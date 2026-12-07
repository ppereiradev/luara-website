// All the site's content in one place.

export const site = {
  name: "Luara Luiza",
  title: "Dra. Luara Luiza",
  role: "Cirurgiã-Dentista",
  specialties: "Especialista em Dentística e Prótese",
  city: "Caruaru, PE",
  cro: "CRO-PE 17.503",
  url: "https://draluaraluiza.com.br",
  // <title> and meta description: the main terms people search for
  seoTitle: "Dra. Luara Luiza | Dentista em Caruaru · Prótese e Dentística",
  description:
    "Dra. Luara Luiza, dentista em Caruaru (PE), especialista em Prótese Dentária e Dentística. Facetas, lentes e laminados, clareamento e reabilitação do sorriso. Agende na QualyClinic.",
  // other names people may use when searching for her
  alternateNames: ["Luara Luiza", "Dra. Luara", "Dentista Luara Luiza", "Luara Luiza de Oliveira"],
};

// Treatments (based on her specializations, courses and cases on the site)
export const treatments = [
  { name: "Facetas em resina", text: "Correção de forma, cor e pequenos desalinhamentos com resina composta." },
  { name: "Lentes e laminados cerâmicos", text: "Lâminas finas de cerâmica para um sorriso harmônico e duradouro." },
  { name: "Clareamento dental", text: "Dentes mais claros com acompanhamento e segurança." },
  { name: "Próteses dentárias", text: "Coroas e próteses que devolvem função e estética ao sorriso." },
  { name: "Restaurações estéticas", text: "Restaurações em resina com anatomia e cor naturais." },
  { name: "Placas para bruxismo e DTM", text: "Dispositivos oclusais para proteger os dentes e aliviar a dor." },
  { name: "Toxina botulínica", text: "Aplicação terapêutica e estética na região orofacial." },
];

// Fill in to show the buttons in the contact section (leave empty to hide).
export const contact = {
  // QualyClinic scheduling (Caruaru)
  // WhatsApp registers this account without the 9th digit: 558182000141 opens the
  // "Qualy Clinic Odontologia Avançada" profile; 5581982000141 does not resolve to it.
  whatsapp: "558182000141",
  phoneLabel: "(81) 98200-0141",
  whatsappMessage: "Olá, gostaria de agendar uma consulta com a Dra. Luara Luiza, por favor.",
  instagram: "https://www.instagram.com/luaralzo/",
  instagramHandle: "@luaralzo",
  email: "",
};

export const about = [
  "Sou cirurgiã-dentista formada em Odontologia pela Uninassau Caruaru, especialista em Prótese Dentária e Dentística pelo IOA IOP, em Campina Grande.",
  "Acredito que cada sorriso é único. Por isso, meu trabalho une técnica, estudo constante e atenção aos detalhes, para devolver função, saúde e naturalidade a cada paciente.",
  "Atendo em Caruaru, na QualyClinic Odontologia Especializada, e também em Garanhuns, na Albuquerque Odontologia.",
];

export const education = [
  {
    title: "Especialização em Prótese Dentária e Dentística",
    place: "IOA IOP · Campina Grande, PB",
  },
  {
    title: "Aperfeiçoamento em Dentística",
    place: "Primazzia",
  },
  {
    title: "Atualização em Dentística",
    place: "Primazzia",
  },
  {
    title: "Graduação em Odontologia",
    place: "Uninassau · Caruaru, PE",
  },
];

// Courses carousel (photos with the certificates), in the order given by the user.
// `context` = one line on what the course is for, shown under the caption.
// `position` = CSS object-position for the 4:5 crop.
export const courses = [
  {
    photo: "fotografia",
    caption: "Imersão em fotografia odontológica",
    context: "Registra cada etapa do tratamento e ajuda a planejar o sorriso junto com o paciente.",
    position: "50% 40%",
  },
  {
    photo: "isolamento",
    caption: "Imersão de Isolamento Absoluto",
    context: "Mantém o dente seco e protegido durante o procedimento, o que faz as restaurações durarem mais.",
    position: "64% 50%",
  },
  {
    photo: "facetas",
    caption: "Imersão em facetas de resina",
    context: "Corrige forma, cor e pequenos desalinhamentos com resultado natural e pouco desgaste do dente.",
    position: "50% 45%",
  },
  {
    photo: "oclusais",
    caption: "Imersão em dispositivos oclusais, bruxismo e DTM",
    context: "Placas sob medida que protegem os dentes do ranger e aliviam a dor na mandíbula.",
    position: "50% 35%",
  },
  {
    photo: "laminados",
    caption: "Imersão em laminados cerâmicos",
    context: "Lâminas finas de cerâmica que transformam o sorriso de forma estável e duradoura.",
    position: "51% 40%",
  },
  {
    photo: "toxina",
    caption: "Imersão em toxina botulínica",
    context: "Usada no tratamento do bruxismo e da dor muscular, e também para harmonizar o sorriso.",
    position: "50% 40%",
  },
];

// Clinics: same card size and info. QualyClinic (Caruaru) comes first, on a white
// background, and has the booking button.
export const clinics = [
  {
    id: "qualy",
    name: "QualyClinic Odontologia Especializada",
    city: "Caruaru, PE",
    address: "Av. Aracati, 248 · Bairro Universitário",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=QualyClinic+Av.+Aracati+248+Caruaru+PE",
    highlight: true,
  },
  {
    id: "albuquerque",
    name: "Albuquerque Odontologia",
    city: "Garanhuns, PE",
    address: "R. Quinze de Novembro, 237 · São José",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Albuquerque+Odontologia+R.+Quinze+de+Novembro+237+S%C3%A3o+Jos%C3%A9+Garanhuns+PE+55295-230",
    highlight: false,
  },
];
export const mainClinic = clinics[0];

// WhatsApp link that opens the chat with the message already written
export const whatsappLink = contact.whatsapp
  ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`
  : "";
