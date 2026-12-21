// LISTADO DE HOJAS · una línea por domingo.
// Para añadir una hoja nueva: copia una línea y cámbiala. El orden de las líneas da igual:
// la portada pone arriba la del próximo domingo, detrás las futuras y al final la del domingo pasado.
// Formato: { fecha:"AAAA-MM-DD", archivo:"AAAA-MM-DD.html", titulo:"...", tiempo:"..." },
const HOJAS = [
  { fecha:"2027-01-10", archivo:"2027-01-10.html", titulo:"Tú eres mi Hijo amado, en ti me complazco", tiempo:"Fiesta del Bautismo del Señor · Ciclo B" },
  { fecha:"2026-12-20", archivo:"2026-12-20.html", titulo:"Concebirás en tu vientre y darás a luz un hijo", tiempo:"IV domingo de Adviento · Ciclo B" },
  { fecha:"2026-12-13", archivo:"2026-12-13.html", titulo:"En medio de vosotros hay uno que no conocéis", tiempo:"III domingo de Adviento (Gaudete) · Ciclo B" },
  { fecha:"2026-12-06", archivo:"2026-12-06.html", titulo:"Enderezad los senderos del Señor", tiempo:"II domingo de Adviento · Ciclo B" },
  { fecha:"2026-11-29", archivo:"2026-11-29.html", titulo:"Velad, pues no sabéis cuándo vendrá el señor de la casa", tiempo:"I domingo de Adviento · Ciclo B" },
  { fecha:"2026-11-22", archivo:"2026-11-22.html", titulo:"Se sentará en el trono de su gloria y separará a unos de otros", tiempo:"Solemnidad de Jesucristo, Rey del Universo · Ciclo A" },
  { fecha:"2026-11-15", archivo:"2026-11-15.html", titulo:"Como has sido fiel en lo poco, entra en el gozo de tu señor", tiempo:"Domingo XXXIII del tiempo ordinario · Ciclo A" },
  { fecha:"2026-11-08", archivo:"2026-11-08.html", titulo:"¡Que llega el esposo, salid a su encuentro!", tiempo:"Domingo XXXII del tiempo ordinario · Ciclo A" },
  { fecha:"2026-11-01", archivo:"2026-11-01.html", titulo:"Alegraos y regocijaos, porque vuestra recompensa será grande en el cielo", tiempo:"Solemnidad de Todos los Santos · Ciclo A" },
  { fecha:"2026-10-25", archivo:"2026-10-25.html", titulo:"Amarás al Señor tu Dios, y a tu prójimo como a ti mismo", tiempo:"Domingo XXX del tiempo ordinario · Ciclo A" },
  { fecha:"2026-10-18", archivo:"2026-10-18.html", titulo:"Dad al César lo que es del César y a Dios lo que es de Dios", tiempo:"Domingo XXIX del tiempo ordinario · Ciclo A" },
  { fecha:"2026-10-11", archivo:"2026-10-11.html", titulo:"A todos los que encontréis, llamadlos a la boda", tiempo:"Domingo XXVIII del tiempo ordinario · Ciclo A" },
  { fecha:"2026-10-04", archivo:"2026-10-04.html", titulo:"Arrendará la viña a otros labradores que le entreguen los frutos a su tiempo", tiempo:"Domingo XXVII del tiempo ordinario · Ciclo A" },
  { fecha:"2026-09-27", archivo:"2026-09-27.html", titulo:"Se arrepintió y fue. Los publicanos y las prostitutas van por delante de vosotros en el reino de Dios", tiempo:"Domingo XXVI del tiempo ordinario · Ciclo A" },
  { fecha:"2026-09-20", archivo:"2026-09-20.html", titulo:"¿Vas a tener envidia porque yo soy bueno?", tiempo:"Domingo XXV del tiempo ordinario · Ciclo A" },
  { fecha:"2026-09-13", archivo:"2026-09-13.html", titulo:"Hasta setenta veces siete", tiempo:"Domingo XXIV del tiempo ordinario · Ciclo A" },
  { fecha:"2026-09-06", archivo:"2026-09-06.html", titulo:"Si te hace caso, has salvado a tu hermano", tiempo:"Domingo XXIII del tiempo ordinario · Ciclo A" },
  { fecha:"2026-06-21", archivo:"2026-06-21.html", titulo:"No tengáis miedo a los que matan el cuerpo", tiempo:"Domingo XII del tiempo ordinario · Ciclo A" },
];
