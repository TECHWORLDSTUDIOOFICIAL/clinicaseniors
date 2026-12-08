/*
 * Contenido de la página.
 * Hoy es estático; más adelante estas listas pueden venir de Supabase
 * (tablas `especialidades`, `diagnosticos`, `testimonios`) sin tocar el HTML.
 */
window.CLINICA = {
  contacto: {
    telefono: "(505) 2222 3467",
    telefonoLink: "tel:+50522223467",
    whatsapp: "(505) 7742 1553",
    whatsappNumero: "50577421553",
    direccion: "De Tica Bus ½ cuadra al norte, Managua, Nicaragua",
    mapa: "https://www.google.com/maps/place/Cl%C3%ADnica+Seniors/@12.1443288,-86.2831309,17z/data=!3m1!4b1!4m6!3m5!1s0x8f7157a21dd1dd63:0xee2f2c8d121f4e0f!8m2!3d12.1443236!4d-86.280556!16s%2Fg%2F11ghjwkkfs",
    facebook: "https://www.facebook.com/seniorsnuevoconcepto/about",
    instagram: "https://www.instagram.com/clinicaseniors/"
  },

  grupos: [
    { id: "primaria", nombre: "Atención primaria" },
    { id: "cronicos", nombre: "Adulto mayor y enfermedades crónicas" },
    { id: "especialidades", nombre: "Especialidades" }
  ],

  especialidades: [
    { nombre: "Medicina General", grupo: "primaria", icono: "stethoscope",
      texto: "Consulta para síntomas nuevos, chequeos de rutina y certificados médicos." },
    { nombre: "Medicina Familiar", grupo: "primaria", icono: "family",
      texto: "Un mismo médico que conoce la historia de toda tu familia, de niños a abuelos." },
    { nombre: "Medicina Interna", grupo: "primaria", icono: "organs",
      texto: "Diagnóstico y control de hipertensión, colesterol, tiroides y enfermedades del adulto." },
    { nombre: "Geriatría", grupo: "cronicos", icono: "cane",
      texto: "Atención especializada para adultos mayores: memoria, caídas, movilidad y medicamentos." },
    { nombre: "Diabetología", grupo: "cronicos", icono: "drop",
      texto: "Control de la glucosa, ajuste de tratamiento y prevención de complicaciones." },
    { nombre: "Nutrición", grupo: "cronicos", icono: "apple",
      texto: "Planes de alimentación según tu edad, peso y condición de salud." },
    { nombre: "Fisioterapia", grupo: "cronicos", icono: "physio",
      texto: "Rehabilitación de lesiones, dolor de espalda y recuperación de la movilidad." },
    { nombre: "Ginecología", grupo: "especialidades", icono: "female",
      texto: "Salud de la mujer en todas sus etapas: controles, citología y menopausia." },
    { nombre: "Urología", grupo: "especialidades", icono: "kidney",
      texto: "Próstata, vías urinarias y riñones, con controles preventivos para hombres mayores de 40." },
    { nombre: "Dermatología", grupo: "especialidades", icono: "skin",
      texto: "Manchas, lunares, alergias y cuidado de la piel en cualquier edad." },
    { nombre: "Otorrinolaringología", grupo: "especialidades", icono: "ear",
      texto: "Oído, nariz y garganta: sinusitis, pérdida de audición y mareos." },
    { nombre: "Psicología", grupo: "especialidades", icono: "mind",
      texto: "Acompañamiento emocional para niños, adultos, cuidadores y adultos mayores." },
    { nombre: "Radiología", grupo: "especialidades", icono: "scan",
      texto: "Lectura e interpretación de estudios de imagen por especialistas." }
  ],

  diagnosticos: [
    { nombre: "Laboratorio clínico", icono: "flask",
      texto: "Exámenes de sangre, orina y perfiles completos." },
    { nombre: "Ultrasonido", icono: "ultrasound",
      texto: "Abdominal, obstétrico, renal, tiroideo y más." },
    { nombre: "Electrocardiograma", icono: "ecg",
      texto: "Evaluación del ritmo y la actividad del corazón." },
    { nombre: "Holter de presión arterial", icono: "pressure",
      texto: "Monitoreo de tu presión durante 24 horas." }
  ],

  testimonios: [
    { nombre: "Ángeles", relacion: "Paciente junto a sus hijos y padres",
      texto: "Encontré el lugar donde mis hijos, mis padres y yo podemos pasar consulta para tratar y prevenir enfermedades." },
    { nombre: "Aurelio René", relacion: "Padre de paciente",
      texto: "Gracias al ultrasonido que le realizaron a mi hijo, pudimos tratar a tiempo una enfermedad que podría haber afectado su salud grandemente. Ahora solamente en Seniors realizamos sus controles." },
    { nombre: "Ana Claudia", relacion: "Hija y cuidadora de paciente",
      texto: "En Clínica Seniors encontré un especialista que atiende a mi madre con calidad humana y científica. Nos da mucha tranquilidad. No solo le indican tratamiento, también nos enseñan cómo cuidar su salud y evitar complicaciones relacionadas con su edad." }
  ]
};
