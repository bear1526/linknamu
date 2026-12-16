// 보여주기용 더미 데이터입니다. 실제 내용으로 바꿔서 사용하세요.

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export type LinkItem = {
  id: string;
  emoji: string;
  title: string;
  description: string;
  url: string;
};

export const profile: Profile = {
  name: "이효진",
  bio: "콜센터 개발자 | 요즘에는 AI개발에 관심이 많아요",
  imageUrl: "/profile.png",
};

export const links: LinkItem[] = [
  {
    id: "github",
    emoji: "🐙",
    title: "깃허브",
    description: "내 코드 저장소",
    url: "https://github.com/bear1526",
  },
  {
    id: "blog",
    emoji: "📝",
    title: "블로그",
    description: "개발 일기와 회고",
    url: "https://blog.naver.com/bear1526",
  },
  {
    id: "email",
    emoji: "📧",
    title: "이메일",
    description: "편하게 연락 주세요",
    url: "mailto:hyojin1526@gmail.com",
  },
];
