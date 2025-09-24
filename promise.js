// promise is an object respresenting the eventual completion or failure of async operation

const card = ['mobile','laptop','tab']

createOrder(card).then(function(orderId){
    console.log(orderId)
    return orderId
}).then(function(orderId){
    return proceedOrder(orderId)
}).then(function(paymentIndo){
    console.log(paymentIndo)
})
.catch(function(err)
{
    console.log(err)
})

function createOrder(card)
{
    const pr = new Promise(function(resolve,reject)
{
    if(!ValidCard(card))
    {
        const error = new Error("Card is not valid")
        reject(error)
    }
    const orderId = "1234"
    if(orderId){
        resolve(orderId)
    }
})
return pr
}
function proceedOrder(orderId)
{
    const pr = new Promise(function(resolve,reject)
{
    resolve(orderId)
})
return pr
}
function ValidCard(card)
{
    return true
}