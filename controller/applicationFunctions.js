import { db } from "../db/connection.js";
import dotenv from "dotenv"
dotenv.config()


// const db = await mysql.createConnection({
//     host: process.env.DB_HOST,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB
// })

// Inserting 

export const addApplication =  async (req, res) =>{
    const {company , apply, sts} = req.body
    
    if(!company){
        return res.status(404).json ({
            status:false, 
            message: "You haven't filled company attributes"
        })
    }
    try {
        let result = null
        if(sts == undefined){
            [result] = await db.execute (
                "insert into applicationTable (company_name, apply) values (?, ?)", [company, apply]
            )
        }
        else
        {
           [result] = await db.execute(
            "insert into applicationTable (company_name, apply, application_status) values (?, ?, ?)", [company, apply, sts]
        )
         }
        if(result.length === 0){
            return res.status(404).json({
                status: false, 
                message: "Can't be inserted"
            })
        }
        return res.status(201).json({
            status: true,
            message: "Successfully inserted", 
            insertId: result.insertId
        })
        
    } catch (error) {
        return res.status(500).json({
            status: false, 
            message: error.message
        })
    }

}


//fetching the data

export const getApplication = async (req, res) =>{
    const { id } = req.params
    if(!id){
        return res.status(404).json({
            status: false,
            message: "Id is not found"
        })
    }
    try {
        const [result] = await db.execute(
            "select * from applicationTable where id = ?", [id]
        )
        if(result.affectedRows === 0)
        {
            return res.status(404).json({
                status: false, 
                message: "Id not found"
            })
        }
        return res.status(200).json({
            status: true, 
            data: result
        })
        
    } catch (error) {
        return res.status(500).json({
            status: false, 
            message: error.message
        })
    }
}

// Update
export const updateApplication = async (req, res) => {
    const { id } = req.params
    const { apply, sts } = req.body

    if (!id) {
        return res.status(404).json({
            status: false,
            message: "Id is not found"
        })
    }

    try {
        let result = null

        if (sts === undefined) {
            [result] = await db.execute(
                "UPDATE applicationTable SET apply = ? WHERE id = ?",
                [apply, id]
            )
        } else {
            [result] = await db.execute(
                "UPDATE applicationTable SET apply = ?, application_status = ? WHERE id = ?",
                [apply, sts, id]
            )
        }

        if (result.length === 0) {
            return res.status(404).json({
                status: false,
                message: "Can't update"
            })
        }

        return res.status(200).json({
            status: true,
            message: "Successfully updated"
        })

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        })
    }
}


// deleting 

export const deleteApplication = async (req, res)=>{
    const {id} = req.params
    if(!id){
        return res.status(404).json({
            status: false, 
            message: "Id is required"
        })
    }
    try {
        const [result] = await db.execute(
            "delete from applicationTable where id = ?", [id]
        )
        if(result.length === 0){
        return res.status(404).json({
        status: false,
        message: "Id not found"
        })
}
        return res.status(200).json({
            status: true, 
            message: "Successfully delete"
        })
        
    } catch (error) {
        return res.status(500).json({
            status: false, 
            message: error.message
        })
    }
}