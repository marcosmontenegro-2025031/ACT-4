import { PersistenciaService } from './services/persistenciaService';
import { mostrarMenu } from './menu/menu';
import './api/server';

const persistencia = new PersistenciaService();
const URL_API = 'https://typicode.com';

async function cargarDatosDeInternet() {
    console.log('--- Iniciando descarga de datos desde la API Pública ---');
    const tiempoInicio = Date.now();

    try {
        const respuesta = await fetch(URL_API);

        if (respuesta.ok === false) {
            throw new Error('El servidor de internet respondió con un error HTTP');
        }

        const datosOriginales = await respuesta.json();

        const clientesLimpios = datosOriginales.map((item: any) => {
            return {
                id: item.id,
                nombre: item.name,
                email: item.email,
                activo: true
            };
        });

        await persistencia.guardarClientes(clientesLimpios);
        console.log('¡Datos guardados con éxito en clientes.json!');

    } catch (error: any) {
        console.log('Se detectó un error en el proceso:');
        console.log('Tipo de error:', error.message);
    } finally {
        const tiempoFin = Date.now();
        const tiempoTotal = tiempoFin - tiempoInicio;
        console.log('Tiempo total de ejecución:', tiempoTotal, 'milisegundos');
        console.log('-------------------------------------------------------');
    }
}

async function main() {
    await cargarDatosDeInternet();
    await mostrarMenu();
}

main();

