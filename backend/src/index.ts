import Express = require("express");
const app = Express()
const port = 3000;
const userRoutes = require("./routes/user.routes")
const productRoutes = require("./routes/product.routes")
const orderRoutes = require("./routes/order.routes")


app.use(Express.json())

app.use("/users", userRoutes)
app.use("/products", productRoutes)
app.use("/order", orderRoutes)
app.get("/",(req,res) => {
    res.send("Hellow express + typescript")
});


app.listen(port, ()=> {
    console.log(`Server Running on port${port}`);
})  