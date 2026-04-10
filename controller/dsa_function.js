import mysql from "mysql2/promise"
const db = await mysql.createConnection({
    host: "localhost",
    user: "testUser",
    password: "1234",
    database: "project"
})

export const getDsa = async (req, res) => {
    const { id } = req.params
    try {
        
    const [checkId] = await db.execute(" SELECT id FROM dsaTable WHERE id =?", [id])

    if (checkId.length === 0) {
        console.log("hit this");
        return res.status(400).json({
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

export const createDsa = async (req, res) => {
    const { questino, isSolve} = req.body
    if (!questino || !isSolve) {
        return res.status(400).json({
            status: false,
            message: "Not filled all the attributes"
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

export const updateDsa = (req, res)=>{
    const {questino} = req.body
    if(!questino){
        return res.status(400)({
            
        })
    }
}