/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: "digital-coffee" | "reverse-thinking" | "market-analysis" | "problem-solving";
  categoryLabel: string;
  publishedAt: string;
  readTime: string;
  image: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  tags: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: "website" | "seo" | "marketing" | "branding" | "automation";
  categoryLabel: string;
  clientName: string;
  industry: string;
  techStack: string[];
  image: string;
  details: {
    problem: string;
    analysis: string;
    solution: string;
    implementation: string;
    results: string[];
  };
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  challenge: string;
  rootCause: string;
  strategy: string;
  implementation: string;
  outcome: string;
  lessonsLearned: string[];
}

export interface ServicePackage {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  tag: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}
