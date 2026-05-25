const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

let balance = 1900
let deposits = []
let withdraws = []
let users = []

app.get("/", (req, res) => {
  res.send("Casino Backend Running 🚀")
})

app.post("/deposit", (req, res) => {

  const { amount, method, number, txId } = req.body

  const deposit = {
    amount,
    method,
    number,
    txId,
    status: "Pending",
    date: new Date().toLocaleString()
  }

  deposits.push(deposit)

  console.log("DEPOSIT HIT:", deposit)

  res.json({
    message: "Deposit request submitted ✔"
  })
})

// 💰 DEPOSIT
app.post("/approve-deposit", (req, res) => {

  const { index } = req.body

  if (!deposits[index]) {
    return res.json({ message: "Invalid deposit index" })
  }

  deposits[index].status = "Approved"

  balance += Number(deposits[index].amount)

  res.json({
    message: "Deposit Approved ✔",
    notify: `Deposit ${deposits[index].amount} approved`
  })
})

app.post("/withdraw", (req, res) => {
  const { amount, method, number } = req.body

  const withdraw = {
    amount,
    method,
    number,
    status: "Pending",
    date: new Date().toLocaleString()
  }

  withdraws.push(withdraw)

  res.json({ message: "Withdraw request submitted ✔" })
})

app.post("/approve-withdraw", (req, res) => {

  const { index } = req.body

  if (!withdraws[index]) {
    return res.json({ message: "Invalid withdraw index" })
  }

  withdraws[index].status = "Approved"

  balance -= Number(withdraws[index].amount)

  res.json({
    message: "Withdraw Approved ✔"
  })
})

// 📊 ADMIN
app.get("/admin", (req, res) => {
  res.json({
    deposits,
    withdraws,
    balance
  })
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})

app.post("/register", (req, res) => {

  const { username, email, password } = req.body

  const user = {
    id: Date.now(),
    username,
    email,
    password,
    balance: 0   // 👈 IMPORTANT FIX
  }

  users.push(user)

  res.json({ message: "Register Success" })
})


app.post("/login", (req, res) => {

  const { email, password } = req.body

  const user = users.find(
    u => u.email === email && u.password === password
  )

  if (!user) {
    return res.json({ message: "Invalid credentials" })
  }

  res.json({
    message: "Login Success ✔",
    user: {
      id: user.id,
      username: user.username,
      balance: user.balance
    }
  })
})