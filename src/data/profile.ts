// 보여주기용 더미 데이터입니다. 실제 내용으로 바꿔서 사용하세요.

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export type LinkItem = {
  id: string;
  title: string;
  description: string;
  url: string;
};

export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코드",
  imageUrl: "/profile-placeholder.svg",
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "GitHub",
    description: "내 코드 저장소",
    url: "https://github.com",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    description: "경력과 이력",
    url: "https://www.linkedin.com",
  },
  {
    id: "blog",
    title: "Blog",
    description: "개발 일기와 회고",
    url: "https://example.com",
  },
];
