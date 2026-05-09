const express = require ('express');
const router = express.Router();

const{
    leerTurnos,
    turnoMedico,
    crearTurno,
    cancelarTurno
} = require ('../services/turnos.services');

router.get('/', async (req, res, next)=>{
    try{
        const turnos = await leerTurnos();
        res.status(200).json({turnos});
    } catch(error){
        next(error);
    }
});

router.get('/medico', async (req, res, next)=>{
    try{
        const medico = await turnoMedico(req.query.medico);
        res.status(200).json({medico});
    }catch(error){
        next(error);
    }
})

router.post('/', async (req, res, next)=>{
    try{
        const nuevoTurno = await crearTurno(req.body);
        res.status(201).json({nuevoTurno});
    }catch(error){
        next(error);
    }
})

router.patch('/:id', async (req, res, next)=>{
    try{
        const id = parseInt(req.params.id);
        const cancelado = await cancelarTurno(id);
        res.status(200).json({cancelado});
    }catch(error){
        next(error);
    }
})

module.exports = router;

