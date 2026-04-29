export type Idea = {
  name: string;
  domainIdea: string;
  targetUsers: string;
  type: string;
  score: number;
  difficulty: string;
  monetization: string[];
  reason: string;
  firstVersionFeatures: string[];
  seo: {
    title: string;
    description: string;
    h1: string;
  };
  articles: string[];
};

export type GenerateIdeasResponse = {
  keyword: string;
  ideas: Idea[];
};
