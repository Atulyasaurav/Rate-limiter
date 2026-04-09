const express = require("express")

const app = express();

class RateHandler{
    constructor(rate, capacity) {
        this.rate = rate
        this.capacity = capacity
        this.token = capacity
        this.lastRefil = Date.now()
    }

    allowRequest(){
        const now = Date.now()
        const timePassed = (now - this.lastRefil)/1000

        this.token = Math.min(this.capacity, this.token + (this.rate * timePassed))
        this.lastRefil = Date.now()

        if( this.token >= 1 ){
            this.token -= 1
            return true
        }
        return false
    }
}

const rateHandler = new RateHandler(1, 5)


const reqHandler = (req, res, next) => {


    if(rateHandler.allowRequest()){
        next()
    }
    else{
        res.status(429).json({"message": "To many request...."})

    }

}

app.get("/", (req, res)=>{
    res.send("Ok")
})

app.get("/rate", reqHandler, (req, res)=>{
    res.send("You have token left")
})



app.listen(3000, ()=>{
    console.log("Server is listening on port 3000.")
})