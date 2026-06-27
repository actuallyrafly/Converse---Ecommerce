import express = require("express");
const router = express.Router();
const prisma = require("../lib/prisma") as import("@prisma/client").PrismaClient;

router.get("/", async(req, res)=> {
    const product = await prisma.products.findMany();
    res.json(product)
})

router.get("/:id", async (req, res)=> {
    const id = Number(req.params.id)

    const product = await prisma.products.findUnique({
        where: {
            id: id
        }
    })
    res.json(product)
})

router.post("/addProduct",async(req, res)=> {
    try {
        console.log(req.body);
        const {name, description, price, stock} = req.body

        if(!name || !description || !price || !stock){
            return res.status(400).json({
                succes: false,
                message: "Field tidak boleh kosong"
            })
        }

        const product = await prisma.products.create({
            data: {
                name,
                description,
                price,
                stock
            }
        })

        res.status(201).json({
            succes:true,
            message: "Product berhasil ditambah",
            data: {
                "id": product.id,
                "name": product.name,
                "description": product.description,
                "price": product.price,
                "stock": product.stock
            }
        })
    } catch (error) {
        res.status(500).json({
            succes: false,
            message: "Terjadi Kesalahan pada server"
        })
    }
})

router.delete("/:id",async(req, res)=> {
    const id = Number(req.params.id)

    const product = await prisma.products.delete({
        where: {
            id: id
        }
    })
    res.json({
        product,
        succes: true,
        message: "Product berhasil dihapus"
    })
})

router.put("/:id",async(req, res)=> {
    try {
        const id = Number(req.params.id);
        const {name, description, stock, price} = req.body

        const product = await prisma.products.update({
            where : {
                id: id
            },
            data : {
                name,
                description,
                stock,
                price
            }
        })

        res.status(200).json({
            succes:true,
            message: "Data berhasil diubah",
            data: {
                "name": product.name,
                "description": product.description,
                "stock": product.stock,
                "price": product.price
            }
        })
    } catch (error) {
        res.status(500).json({
            succes: false,
            message: `Terjadi kesalahan pada server:${error}` 
        })
    }
    
    
})

module.exports = router;