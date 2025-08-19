
const express = require('express')
const {createArtiste,getAllArtistes,getOneArtiste,updateArtiste,deleteArtiste} = require('../controller/controller')

const router = express.Router();

router.post('/artiste',createArtiste);

router.get('/artiste',getAllArtistes);

router.get('/artiste/:id',getOneArtiste);

router.patch('/artiste/:id',updateArtiste);

router.delete('/artiste/:id',deleteArtiste);

module.exports = router