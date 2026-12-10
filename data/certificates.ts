import type { LocalizedField } from "./projects";

export type Certificate = {
  id: string;
  name: LocalizedField;
  issuer: string;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  verifyUrl: string;
  image: string;
  credentialId?: string;
};

export const certificates: Certificate[] = [
  {
    id: "neo4j-certified-professional",
    name: {
      en: "Neo4j Certified Professional",
      fr: "Neo4j Certified Professional",
    },
    issuer: "Neo4j GraphAcademy",
    date: "2026-05-18",
    verifyUrl:
      "https://graphacademy.neo4j.com/c/de572794-7bf2-4355-a4ed-c22849451c1e",
    image: "/images/certificates/neo4j-certified-professional.webp",
    credentialId: "de572794-7bf2-4355-a4ed-c22849451c1e",
  },
  {
    id: "apollo-graph-developer-associate",
    name: {
      en: "Apollo Graph Developer - Associate",
      fr: "Apollo Graph Developer - Associate",
    },
    issuer: "Apollo GraphQL",
    date: "2026-05-18",
    verifyUrl:
      "https://www.apollographql.com/tutorials/certifications/41537f70-3eac-435f-b170-6eb2854c88a0",
    image: "/images/certificates/apollo-graph-developer-associate.webp",
    credentialId: "41537f70-3eac-435f-b170-6eb2854c88a0",
  },
];
