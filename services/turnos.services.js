// -Crear un turno (paciente, médico, fecha, hora)
// -Listar todos los turnos
// -Cancelar un turno por id
// -Ver los turnos de un médico específico

const fs = require ("fs").promises;
const path = require ("path");

const rutaTurnos = path.join(__dirname, "..", "data", "turnos.json");

// LEER TURNOS
async function leerTurnos(){
    const turnos = await fs.readFile(rutaTurnos, "utf-8");
    return JSON.parse(turnos);
}

// GUARDAR TURNOS
async function guardarTurno(turno){
    const turnoEnTexto = JSON.stringify(turno, null, 2);
    await fs.writeFile(rutaTurnos, turnoEnTexto)
}

async function crearTurno(nuevoTurno){
    const turnos = await leerTurnos();


    const fecha = new Date(nuevoTurno.fecha);
    if(isNaN(fecha.getTime())){
        const error = new Error('Fecha incorrecta');
        error.status=400;
        throw error;
    }

    const horaValida= /^\d{2}:\d{2}$/.test(nuevoTurno.hora);
    if(!horaValida){
        const error = new Error('Hora invalida');
        error.status=400;
        throw error;
    }

    if(!nuevoTurno.nombre){
        const error = new Error('Falta nombre');
        error.status=400;
        throw error;
    }

    if(!nuevoTurno.medico){
        const error = new Error('Falta el nombre del medico');
        error.status=400;
        throw error;
    }

    const maxId= turnos.reduce((max, t) =>{
        return t.id > max ? t.id : max;}, 0);

    nuevoTurno.id = maxId + 1;
    
    turnos.push(nuevoTurno);
    await guardarTurno(turnos);
    return nuevoTurno;
}


// LISTAR TODOS LOS TURNOS
async function todosLosTurnos(){
    return await leerTurnos();
}

// CANCELAR UN TURNO POR ID
async function cancelarTurno(id){
    const turnos = await leerTurnos();

    const turnosActualizados = turnos.filter((t)=>{
        return t.id !== id;
    });

    if(turnosActualizados.length === turnos.length){
        const error = new Error('Id no encontrado');
        error.status=404;
        throw error;
    }
    
    await guardarTurno(turnosActualizados);
    return turnosActualizados;
}

// VER TURNOS DE UN MEDICO ESPECIFICO
async function turnoMedico(medico){
    const turnos = await leerTurnos();
    const turnoPorMedico = turnos.filter((t)=> t.medico === medico);
    if(turnoPorMedico.length === 0){
        const error = new Error('No hay turnos guardados');
        error.status=404;
        throw error;
    }
    return turnoPorMedico;
}

module.exports={
    leerTurnos,
    turnoMedico,
    crearTurno,
    cancelarTurno
}