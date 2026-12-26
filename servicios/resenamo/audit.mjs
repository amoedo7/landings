export const questions = {
profile:"Confirmar que tenés una ficha válida y acceso de gestión.",
info:"Revisar categoría, horarios, fotos y datos de contacto.",
reviews:"Crear un enlace a opiniones auténticas y facilitarlo con un QR.",
requests:"Pedir opiniones a todos tus clientes reales sin incentivos ni selección por satisfacción.",
responses:"Organizar respuestas respetuosas para todas las valoraciones."
};
export function evaluateAudit(answers) {
const vals=Object.keys(questions).map(k=>answers[k]);
if(vals.some(x=>!["yes","no","unknown"].includes(x))) throw new Error("Respondé las cinco preguntas.");
const yes=vals.filter(v=>v==="yes").length;
const missing=Object.entries(questions).filter(([k])=>answers[k]!=="yes").map(([,v])=>v);
return {yes,total:5,title:yes<=1?"Hay una base por construir":yes<=3?"Hay oportunidades de mejora":"Tu perfil parece bien encaminado",recommendations:missing.length?missing:["Mantener los datos al día y revisar la evolución de forma periódica."]};
}
export function makeMessage(name,plan,result) {
return ["Hola, quiero consultar por ReseñAMO.",name?"Negocio: "+name.trim():"",plan?"Plan de interés: "+plan:"","Autoauditoría: "+result.yes+"/"+result.total+" puntos confirmados por mí.","Próximos pasos: "+result.recommendations.join(" | "),"¿Podrían revisar mi perfil de Google y cotizar el servicio?"].filter(Boolean).join("\n");
}
