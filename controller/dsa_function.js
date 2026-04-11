import mysql from "mysql2/promise"
import dotenv from "dotenv"
dotenv.config()

const db = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB
})
// Get the data accordingly only need id for params

export const getDsa = async (req, res) => {
    const { id } = req.params
    try {

    const [checkId] = await db.execute(" SELECT id FROM dsaTable WHERE id =?", [id])

    if (checkId.length === 0) {
        console.log("hit this");
        return res.status(404).json({
            status: false,
            message: "Id not found"
        })
    }
    const [rows] = await db.execute("SELECT *FROM dsaTable WHERE id =?", [id]);
        return res.status(200).json({
            status: true,
            id: id,
            data: rows
        })
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        })

    }
}

// For inserting a row need questino and isSolve

export const createDsa = async (req, res) => {
    const { questino, isSolve} = req.body
    if (!questino || !isSolve) {
        return res.status(400).json({
            status: false,
            message: "You've not filled all the attributes"
        })
    }
    try {
        const [result] = await db.execute(
            "INSERT INTO dsaTable (questino, isSolve) VALUES (?, ?)",
            [questino, isSolve]
        )
        res.status(201).json({
            status: true,
            message: "Succesfully inserted",
            insertId: result.insertId
        })

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        })
    }

}

// This is for update need only id and updateSolver which will be effected on isSolve property 


export const updateDsa = async (req, res) => {
    const { id } = req.params;
    const { updateSolve } = req.body;

    if (!id) {
        return res.status(400).json({
            status: false,
            message: "ID is required to this operation"
        });
    }

    if (!updateSolve) {
        return res.status(400).json({
            status: false,
            message: "updateSolve is required"
        });
    }

    try {
        const [result] = await db.execute(
            "UPDATE dsaTable SET isSolve = ? WHERE id = ?",
            [updateSolve, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: false,
                message: "ID not found"
            });
        }

        return res.status(200).json({
            status: true,
            message: "Successfully updated"
        });

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        });
    }
};


// this again need onlh id for delete

export const deleteQuestion = async (req, res) => {
    const { id } = req.params;
    if(!id){
        return res.status(400).json({
            status: false, 
            message: "Id not found"
        })
    }
    try {
        const [result] = await db.execute("delete from dsaTable where id = ?", [id])
        if(result.affectedRows === 0){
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

// the second one is not professional one

// export const updateDsa = async (req, res)=>{
//     const {updateQues} = req.body
//     if(!updateQues){
//         return res.status(400)({
//             status: false,
//             message: "Question is required"
//         })
//     }
//     const {updateSolve} = req.body
//     if (!updateSolve) {
//         return res.status(400).json({
//             status: false,
//             message: "updateSolve is required"
//         });
//     }
//     try {
//         const [result] = await db.execute("UPDATE dsaTable SET isSolve = ? WHERE questino = ?", [updateSolve, updateQues])
//         if (result.affectedRows === 0) {
//             return res.status(404).json({
//                 status: false,
//                 message: "ID not found"
//             });
//         }
//         return res.status(200).json({
//             status: true, 
//             message: "Succesfully update",
//             updateId: result.updateId
//         })
        
//     } catch (error) {
//         return res.status(400).json({
//             status: false,
//             message: "Can't update"
//         })
//     }
// }
