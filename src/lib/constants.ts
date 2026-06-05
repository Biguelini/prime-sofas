/**
 * Constantes e dados mockados para a landing page Prime Sofás.
 * Centraliza todos os textos, dados de depoimentos, FAQs, benefícios, etc.
 * Facilita manutenção e futura integração com CMS.
 */

// ==========================================
// DADOS DA EMPRESA
// ==========================================
export const COMPANY = {
  name: "Prime Sofás",
  tagline: "Higienização Profissional de Sofás",
  phone: "(11) 99999-9999",
  whatsapp: "5511999999999",
  whatsappLink: "https://wa.me/5511999999999",
  email: "contato@primesofas.com.br",
  address: "São Paulo, SP",
  instagram: "https://instagram.com/primesofas",
  facebook: "https://facebook.com/primesofas",
  serviceArea: "São Paulo e Grande São Paulo",
  workingHours: "Seg a Sáb, 8h às 18h",
} as const;

// ==========================================
// NAVEGAÇÃO
// ==========================================
export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Resultados", href: "#antes-depois" },
  { label: "Benefícios", href: "#beneficios" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Orçamento", href: "#orcamento" },
  { label: "FAQ", href: "#faq" },
] as const;

// ==========================================
// HERO STATS
// ==========================================
export const HERO_STATS = [
  { value: "+500", label: "Sofás Higienizados" },
  { value: "24h", label: "Atendimento Rápido" },
  { value: "100%", label: "Produtos Certificados" },
] as const;

// ==========================================
// BENEFÍCIOS
// ==========================================
export const BENEFITS = [
  {
    icon: "Bug",
    title: "Elimina Ácaros",
    description:
      "Remoção completa de ácaros e alérgenos, ideal para quem sofre com alergias e problemas respiratórios.",
  },
  {
    icon: "Sparkles",
    title: "Remove Manchas",
    description:
      "Tratamento especializado para manchas de café, vinho, gordura e outros tipos de sujeira persistente.",
  },
  {
    icon: "Wind",
    title: "Neutraliza Odores",
    description:
      "Eliminação total de odores desagradáveis como cheiro de pet, mofo e cigarro do tecido.",
  },
  {
    icon: "Timer",
    title: "Secagem Rápida",
    description:
      "Tecnologia de extração avançada que garante secagem em poucas horas após a higienização.",
  },
  {
    icon: "ShieldCheck",
    title: "Produtos Seguros",
    description:
      "Utilizamos apenas produtos biodegradáveis e certificados, seguros para crianças e pets.",
  },
  {
    icon: "Home",
    title: "Atendimento Domiciliar",
    description:
      "Realizamos todo o serviço no conforto da sua casa, sem necessidade de transporte do sofá.",
  },
] as const;

// ==========================================
// COMO FUNCIONA (TIMELINE)
// ==========================================
export const STEPS = [
  {
    step: 1,
    title: "Solicite Orçamento",
    description:
      "Entre em contato pelo WhatsApp ou formulário. Enviamos o orçamento em minutos.",
  },
  {
    step: 2,
    title: "Agende o Atendimento",
    description:
      "Escolha o melhor dia e horário. Atendemos de segunda a sábado, com horários flexíveis.",
  },
  {
    step: 3,
    title: "Higienização Profissional",
    description:
      "Nossa equipe realiza a limpeza profunda com equipamentos profissionais na sua casa.",
  },
  {
    step: 4,
    title: "Sofá Renovado",
    description:
      "Aproveite seu sofá limpo, higienizado e com aspecto de novo. Resultado garantido.",
  },
] as const;

// ==========================================
// DEPOIMENTOS
// ==========================================
export const TESTIMONIALS = [
  {
    name: "Ana Carolina S.",
    location: "Moema, SP",
    rating: 5,
    text: "Incrível a diferença! Meu sofá parecia novo depois da higienização. Equipe super profissional e pontual. Recomendo demais!",
    initials: "AC",
  },
  {
    name: "Roberto M.",
    location: "Pinheiros, SP",
    rating: 5,
    text: "Tinha manchas no sofá que eu achava que nunca sairiam. A Prime Sofás removeu tudo! O resultado superou minhas expectativas.",
    initials: "RM",
  },
  {
    name: "Juliana P.",
    location: "Vila Mariana, SP",
    rating: 5,
    text: "Serviço excelente! Tenho dois gatos e o sofá estava com muito cheiro. Depois da limpeza ficou perfeito, sem odor nenhum.",
    initials: "JP",
  },
  {
    name: "Carlos E.",
    location: "Tatuapé, SP",
    rating: 5,
    text: "Profissionalismo do início ao fim. Atendimento rápido pelo WhatsApp, preço justo e resultado impecável. Já agendei a próxima!",
    initials: "CE",
  },
] as const;

// ==========================================
// GALERIA
// ==========================================
export const GALLERY_IMAGES = [
  {
    src: "/images/gallery-1.png",
    alt: "Profissional realizando higienização de sofá",
    title: "Higienização em andamento",
  },
  {
    src: "/images/gallery-2.png",
    alt: "Sofá branco limpo e renovado",
    title: "Resultado final",
  },
  {
    src: "/images/hero-sofa.png",
    alt: "Sofá cinza higienizado em sala moderna",
    title: "Sofá renovado",
  },
  {
    src: "/images/after-1.png",
    alt: "Sofá bege após limpeza profissional",
    title: "Antes e depois",
  },
] as const;

// ==========================================
// FAQ
// ==========================================
export const FAQ_ITEMS = [
  {
    question: "Quanto tempo demora a higienização?",
    answer:
      "O tempo varia de acordo com o tamanho e o estado do sofá. Em média, a higienização de um sofá de 3 lugares leva entre 40 minutos a 1 hora. Sofás maiores ou com manchas mais difíceis podem levar um pouco mais.",
  },
  {
    question: "Quanto custa a higienização de sofá?",
    answer:
      "O valor depende do tipo e tamanho do sofá, além do estado de conservação. Trabalhamos com preços justos e competitivos. Solicite um orçamento sem compromisso pelo WhatsApp e teremos prazer em atendê-lo.",
  },
  {
    question: "Quanto tempo o sofá leva para secar?",
    answer:
      "Com nossa tecnologia de extração avançada, o sofá fica com umidade mínima após o serviço. Em condições normais, a secagem completa leva entre 2 a 4 horas, dependendo da ventilação do ambiente.",
  },
  {
    question: "Quais tipos de manchas vocês conseguem remover?",
    answer:
      "Removemos a maioria das manchas, incluindo café, vinho, refrigerante, gordura, tinta, sangue, urina de pets e muito mais. Algumas manchas muito antigas ou de produtos químicos podem necessitar de tratamento especial.",
  },
  {
    question: "Como funciona o atendimento domiciliar?",
    answer:
      "Realizamos todo o serviço na sua casa. Nossa equipe chega no horário agendado com todos os equipamentos necessários. Você não precisa se preocupar com nada — fazemos a proteção do ambiente e deixamos tudo limpo ao finalizar.",
  },
] as const;

// ==========================================
// TIPOS DE SOFÁ (para o formulário)
// ==========================================
export const SOFA_TYPES = [
  "2 Lugares",
  "3 Lugares",
  "4 Lugares",
  "Sofá em L",
  "Sofá Retrátil",
  "Sofá Cama",
  "Poltrona",
  "Chaise",
  "Outro",
] as const;
