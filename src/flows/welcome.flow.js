import line from "../utils/line.js";
import { addKeyword, EVENTS } from "@builderbot/bot";
import yearFlow from "./year.flow.js";

const welcomeFlow = addKeyword(['empezar'])
        .addAnswer(
            '🤖 Bienvenido al *BOT CONTABLE*\n\n' + 
            'Le doy la bienvenida a nuestro servicio de Asistencia para la gestión de DDJJ. Le acompañaré en cada paso para asegurar que su documentación sea cargada de manera correcta y confidencial.'
        )
        .addAnswer(
        '🤖 *BOT CONTABLE*\n\n' + 
        `${line}` + 
        '💬 *¿EN QUÉ PUEDO AYUDARTE?*\n\n' + 
        '*1*. 📁 Subir documento\n' + 
        '  _Adjuntar facturas o comprobantes_\n\n' + 

        '*2*. ❓ Tipo de documentación\n' + 
        '  _Ver qué documentos aceptamos_\n\n' + 
        
        '*3*. 🚪 Salir\n' + 
        '  _Finalizar conversación_\n\n' + 

        `${line}` +
        
        // Instrucción
        '💡 Escribe el número (1-3)',
        {
            capture: true, 
        },
        async (ctx, { endFlow, fallBack, flowDynamic, gotoFlow }) => {
            const answer = ctx.body.toLowerCase().trim();
            if (answer === '2' || answer.includes('tipo de documentación')) {
                return fallBack(
                    '📋 *TIPOS DE DOCUMENTACIÓN ACEPTADA*\n\n' +
                    `${line}` +
            
                    // Explicación
                    'Para garantizar un procesamiento eficiente y legal, solo podemos aceptar los siguientes formatos de documentos:\n\n' +
                    
                    // Listado de Documentos
                    '*Documentos Fiscales y Legales (Requeridos):*\n' +
                    '  - ✅ Resumen bancario / Saldo de cuentas\n' +
                    '  - ✅ Realización de inversiones / Detalle de operaciones\n' +
                    '  - ✅ Adquisición o venta de propiedades / vehículos\n\n' +
                    '  - ✅ Otra documentación no clasificada\n\n' +
                    
                    '*Formatos de Archivo Permitidos:*\n' +
                    '  - 📁 Documentos: *PDF* (Recomendado) y *DOCX*.\n' +
                    '  - 📸 Imágenes: *JPG* o *PNG* (solo para documentos escaneados).\n\n' +
                    
                    // Cierre y Llamada a la Acción
                    '🛑 *IMPORTANTE*: No se aceptan archivos ZIP, RAR ni enlaces externos.\n\n' +
                    '📝 Ahora que conoces los formatos, ¿qué deseas hacer?\n' + 
                     `${line}` +
                    // Instrucción para regresar
                    'Escribe *1* para *Subir Documentos* o *3* para salir del servicio.',
                );
            }
            if (answer === '1' || answer.includes('si') || answer.includes('quiero')) {
                return gotoFlow(yearFlow);
            }
            if (answer === '3' || answer.includes('no') || answer.includes('gracias')) {
                return endFlow('🤖 Entendido. Puedes volver a escribirme cuando lo desees.');
            }
            
            return fallBack('❌ Lo siento, no entendí tu respuesta. Por favor, envíame el número **1**, **2**, o **3**.');
        }
    );

export default welcomeFlow;