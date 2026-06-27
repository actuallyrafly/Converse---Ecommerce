import Express = require("express");
const router = Express.Router();
const prisma = require("../lib/prisma") as import("@prisma/client").PrismaClient;


router.get("/",async (req, res) => {
    const users = await prisma.user.findMany();
    res.json(users);
})

router.get("/:id",async (req, res)=> {
    const id = Number(req.params.id)
    
    const users = await prisma.user.findUnique(
        {
            where: {
                id: id
            }
        }
    )
    res.json(users)
    }
)

router.post("/register",async (req, res)=> {
    try {
        const {username, email, password, role} = req.body
        
        if(!username || !email || !password){
            return res.status(400).json({
                succes:false,
                message: "Semua field wajib diisi"
            })
        }
    
        const user = await prisma.user.create({
            data: {
                username,
                email,
                password,
                role
            }
        })
        console.log(user);
        
        res.status(201).json({
            succes:true,
            message: "User Berhasil Dibuat",
            data: {
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "role": user.role
            }
        })
    } catch (error) {
        res.status(500).json({
            succes: false,
            message: "Terjadi Kesalahan pada server"
        })
    }
})

router.delete("/:id", async(req, res)=> {
    const id = Number(req.params.id);
    const user = await prisma.user.delete({
        where: {
            id: id
        }
    })
    res.status(200).json({
        succes:true,
        message: "User berhasil dihapus"
    })
})

router.put("/:id", async(req, res)=> {
    const id = Number(req.params.id);
    const {username, password, email} = req.body

    const user = await prisma.user.update({
        where: {
            id: id
        },
        data: {
            username,
            email,
            password
        }
    })

    res.status(200).json({
        succes: true,
        message: "Profil berhasil diperbarui",
        data: {
            "id": user.id,
            "username": user.username,
            "email": user.email
        }
    })
})


module.exports = router;

