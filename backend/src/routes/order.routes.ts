import express = require("express");
const router = express.Router();
const prisma = require("../lib/prisma") as import("@prisma/client").PrismaClient;

router.get("/", async(req, res)=> {
    const order = await prisma.orders.findMany()

    res.status(200).json(order)
})

router.get("/:id",async(req, res) => {
    const id = Number(req.params.id);

    const order = await prisma.orders.findUnique({
        where: {
            id: id
        }
    })

    res.status(200).json(order)
})

router.post("/",async(req, res) => {
    try {
        const {quantity, userId, productId} = req.body

        const product = await prisma.products.findUnique({
            where: {
                id: productId
            }
        })

        if( !product || product.stock <  quantity){
            return  res.status(400).json({
                succes:false,
                message: "Product Habis"
                
            })
        }

        const totalPrice = product.price * quantity

        const order = await prisma.orders.create({
            data: {
                totalPrice,
                status: "PENDING",
                userId
            }
        })

        const orderItem = await prisma.orderItem.create({
            data: {
                orderId : order.id,
                quantity,
                price: product.price,
                productId
            }
        })

        await prisma.products.update({
            where: {
                id: product.id
            },
            data: {
                stock: product.stock - quantity
            }
        })

        res.status(201).json({
            success: true,
            message:"Order berhasil dibuat",
            data: {
                orderId: order.id
            }
        })

    } catch (error) {
        res.status(500).json({
            success:false,
            message: "Terjadi kesalahan pada server"
        })
    }
})


module.exports = router;