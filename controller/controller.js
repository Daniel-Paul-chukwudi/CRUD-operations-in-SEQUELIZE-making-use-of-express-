
// one method of exporting
// const createArtist = async ()=>{

// const { truncate } = require("../models/artiste");


// }

// module.exports = createArtist;

// better method

const artisteModel = require('../models/artiste')

//post: create an artiste 
exports.createArtiste = async (req , res)=>{
    try {
        // extract needed values
        const {name,gender,genre,is_Married,country,record_label}= req.body

        const check= await artisteModel.findAll({
                        where: {
                    name: name,
                            },
                        });
        
        const newArtiste = await artisteModel.create({
            name,
            gender,
            genre,
            record_label,
            is_Married,
            country
        }) 

        //send a success response
        res.status(201).json({
            message:"Created successfully",
            data: newArtiste
        })

        

        // if(check !== -2){
        //     res.status(400).json({
        //         message: "name already exists",
        //         data: `the name ${name} already exists in the database`

        //     })
        // }else{

        // // create a nw instance or item of the model and save to db immidiately
        // const newArtiste = await artisteModel.create({
        //     name,
        //     gender,
        //     genre,
        //     record_label,
        //     is_Married,
        //     country
        // }) 

        // //send a success response
        // res.status(201).json({
        //     message:"Created successfully",
        //     data: newArtiste
        // })

        // }

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

//read: get all artistes
exports.getAllArtistes= async (req,res)=>{
    try {
        const allArtistes = await artisteModel.findAll()

        res.status(200).json({
            message:"All artists in the database",
            data: allArtistes
        })
        
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
};

//get on artist
exports.getOneArtiste = async (req,res)=>{
    try {
        const id = req.params.id

        const Artiste = await artisteModel.findByPk(id)

        if (!Artiste){
            res.status(404).json({
                message:`Artiste with id: ${id} not found`
            })
        }

        res.status(200).json({
            message:"Artiste found",
            data: Artiste
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


exports.updateArtiste = async (req,res)=>{

    const {name,gender,genre,is_Married,country,record_label}= req.body

    const id =req.params.id

    const Artiste = await artisteModel.findByPk(id)

    if(!Artiste){
        res.status(404).json({
                message:`Artiste with id: ${id} not found`
            })
    }else{
        const target = await artisteModel.findOne({ 
            where: { 
                id: id } 
            });

        // const targetindex = await artisteModel.fin

        const updatedTarget = await artisteModel.update({
                                            name:name||target.name,
                                            gender:gender||target.gender,
                                            genre:genre||target.genre,
                                            record_label:record_label||target.record_label,
                                            is_Married:`${is_Married}`||`${target.is_Married}`,
                                            country:country||target.country
                                        },{
                                        where: {
                                        id:id,
                                            },
                                        },
                                        );


        res.status(200).json({
            message:"found U w U",
            data: target
            
        })
    }

}

exports.deleteArtiste=async (req,res)=>{
    const id =req.params.id

    const Artiste = await artisteModel.findByPk(id)

    if(!Artiste){
        res.status(404).json({
                message:`Artiste with id: ${id} not found`
            })
    }else{
    await artisteModel.destroy({
        where: {
            id: id,
        },
        });

        res.status(200).json({
            message:`The artiste with the id: ${id} has been deleted successfully`,
            data:`Sayonara`
        })
    }
}