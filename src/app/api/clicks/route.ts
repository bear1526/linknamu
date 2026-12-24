import { connection } from "next/server";
import { links } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

const linkIds = new Set(links.map((link) => link.id));

// GET /api/clicks → 모든 링크의 클릭 수를 한 번에 돌려줍니다. 예: { "github": 42, "blog": 0 }
export async function GET() {
  // 빌드 때 미리 만들어 두지 않고, 요청이 올 때마다 DB에서 최신 값을 읽습니다.
  await connection();

  try {
    const collection = await getClicksCollection();
    const docs = await collection.find({ _id: { $in: [...linkIds] } }).toArray();

    const counts: Record<string, number> = {};
    for (const id of linkIds) counts[id] = 0;
    for (const doc of docs) counts[doc._id] = doc.count;

    return Response.json(counts, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

// POST /api/clicks  body: { "linkId": "github" } → 해당 링크의 클릭 수를 1 올립니다.
export async function POST(request: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await request.json());
  } catch {
    return Response.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  // 등록된 링크만 집계해서 아무 값이나 DB에 쌓이지 않도록 합니다.
  if (typeof linkId !== "string" || !linkIds.has(linkId)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const collection = await getClicksCollection();
    const doc = await collection.findOneAndUpdate(
      { _id: linkId },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ linkId, count: doc?.count ?? 1 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
