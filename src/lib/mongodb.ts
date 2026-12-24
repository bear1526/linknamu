import { MongoClient, type Collection } from "mongodb";

export type ClickDoc = {
  _id: string; // 링크 id (예: "github")
  count: number;
};

// 개발 모드에서는 코드가 바뀔 때마다 모듈이 다시 실행되므로,
// 연결을 전역에 보관해 연결이 계속 늘어나지 않도록 합니다.
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> {
  if (!globalForMongo._mongoClientPromise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI 환경변수가 설정되지 않았습니다. .env.local을 확인하세요.");
    }
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect().catch((error) => {
      // 연결에 실패하면 다음 요청에서 다시 시도할 수 있게 비워 둡니다.
      globalForMongo._mongoClientPromise = undefined;
      throw error;
    });
  }
  return globalForMongo._mongoClientPromise;
}

export async function getClicksCollection(): Promise<Collection<ClickDoc>> {
  const client = await getClient();
  // 데이터베이스 이름은 MONGODB_URI 경로(/linknamu)에서 가져옵니다.
  return client.db().collection<ClickDoc>("clicks");
}
