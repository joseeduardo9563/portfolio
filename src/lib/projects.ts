// lib/projects.ts
export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  role: string;
  period?: string;
  tags: string[];
  highlights: string[]; // bullets de impacto
  stack: string[];
  problem: string;
  solution: string;
  impact: string[];
  responsibilities: string[];
  images?: { src: string; alt: string }[];
  links?: { label: string; href: string }[]; // se tiver (github, loja, etc.)
};

export const projects: Project[] = [
  {
    slug: "viva-mais-card",
    title: "Viva Mais Card",
    subtitle: "App de benefícios com cupons e teleconsulta",
    role: "Senior Mobile Developer (React Native)",
    period: "AdaptWeb • 2019–2022",
    tags: ["Mobile", "Payments/Benefits", "Production"],
    highlights: [
      "Entrega e evolução de app em produção (App Store / Google Play)",
      "Integrações REST/SOAP e APIs em PHP/ASP",
      "Foco em performance, estabilidade e UX",
    ],
    stack: ["React Native", "JavaScript", "Node.js", "REST", "SOAP", "MySQL", "Oracle", "Postman", "Swagger", "Azure DevOps", "Scrum"],
    problem:
      "Criar uma experiência mobile confiável para benefícios e parcerias, com fluxos de cupom e teleconsulta integrados a serviços externos.",
    solution:
      "Arquitetura modular no app, integração com APIs REST/SOAP, validação/documentação de serviços e pipeline de publicação/manutenção nas lojas.",
    impact: [
      "Funcionalidades-chave: cupons e teleconsulta no app",
      "Aplicativo publicado e mantido em produção",
    ],
    responsibilities: [
      "Implementação de features e melhorias contínuas",
      "Integração com APIs e bancos",
      "Apoio técnico ao time e alinhamento com PO",
    ],
    images: [{ src: "/projects/viva-mais-card-cover.png", alt: "Viva Mais Card" }],
  },
  {
    slug: "crm-offline-first",
    title: "CRM App Offline-first",
    subtitle: "App para equipes de campo com operação sem internet",
    role: "Senior Mobile Developer (React Native)",
    period: "AdaptWeb • 2019–2022",
    tags: ["Offline-first", "Sync", "Field Ops"],
    highlights: [
      "Estratégia offline-first com persistência local",
      "Sincronização e tratamento de falhas de conectividade",
      "Estabilidade e experiência em campo",
    ],
    stack: ["React Native", "Realm DB", "MySQL", "REST", "SOAP", "Postman", "Swagger", "Azure DevOps", "Scrum"],
    problem:
      "Garantir continuidade operacional para times em campo, mesmo com conectividade limitada, mantendo dados íntegros.",
    solution:
      "Persistência local com Realm DB, estratégia de sincronização e mecanismos de recuperação/consistência para fluxos críticos.",
    impact: [
      "Operação confiável em ambientes com baixa conectividade",
      "Melhoria de produtividade para equipes de campo",
    ],
    responsibilities: [
      "Definição de persistência e sincronização",
      "Integração com APIs e modelagem de dados",
      "Evolução técnica e entregas contínuas",
    ],
    images: [{ src: "/projects/crm-offline-cover.png", alt: "CRM App Offline-first" }],
  },
  {
    slug: "sebrae-rede-app-web",
    title: "Sebrae App & Web (Rede Social)",
    subtitle: "Plataforma web e mobile de alcance nacional",
    role: "Frontend & Mobile Developer",
    period: "Best.Projects • 2023–2024",
    tags: ["Web", "Mobile", "Scalable UI"],
    highlights: [
      "React/Next + React Native em plataforma nacional",
      "Integração com APIs e foco em performance",
      "Trabalho próximo ao PO e entregas contínuas",
    ],
    stack: ["React", "Next.js", "React Native", "TypeScript", "Node.js", "Tailwind", "REST", "SOAP", "GitHub", "GitLab", "Postman", "Newman", "Swagger", "Scrum"],
    problem:
      "Entregar uma experiência consistente entre web e mobile com componentes escaláveis e integrações robustas.",
    solution:
      "Componentização, padrões de UI reutilizável, integração API-driven e processos de qualidade (testes de API/documentação).",
    impact: [
      "Funcionalidades entregues com foco em usabilidade e escalabilidade",
      "Evolução contínua em time multidisciplinar",
    ],
    responsibilities: [
      "Desenvolvimento de features web/mobile",
      "Integrações e padronização de UI",
      "Refinamento e melhorias com PO",
    ],
    images: [{ src: "/projects/sebrae-cover.png", alt: "Sebrae App & Web" }],
  },
  {
    slug: "erp-coopfam",
    title: "ERP Coopfam",
    subtitle: "Evolução de ERP com integrações e performance",
    role: "Full Stack Developer",
    period: "Coopfam • 2024–2026",
    tags: ["ERP", "Integrations", "Performance"],
    highlights: [
      "Otimizações em módulos fiscais e certificação",
      "Integração de novos meios de pagamento (boletos)",
      "APIs REST/SOAP e confiabilidade do sistema",
    ],
    stack: ["C#", "REST", "SOAP", "SQL", "Postman", "Newman", "Swagger", "GitHub", "Scrum"],
    problem:
      "Melhorar performance e ampliar integrações em módulos críticos do ERP, garantindo estabilidade.",
    solution:
      "Otimizações e melhorias de fluxo, integrações REST/SOAP e validação com ferramentas de API para reduzir regressões.",
    impact: [
      "Performance melhorada em módulos críticos",
      "Novas formas de pagamento integradas (Sicredi/Santander)",
    ],
    responsibilities: [
      "Implementação e manutenção de funcionalidades",
      "Integrações entre sistemas internos/externos",
      "Participação em cerimônias e entregas Scrum",
    ],
    images: [{ src: "/projects/erp-coopfam-cover.png", alt: "ERP Coopfam" }],
  },
];