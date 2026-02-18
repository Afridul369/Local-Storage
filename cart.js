const handleCart=()=>{
    const productName = document.getElementById('productName')
    const Quantity = document.getElementById('quantity')

    const name = productName.value
    const quantity = Quantity.value
    handleSetToLocalStorage(name,quantity)
    displayCart(name,quantity)
    
    productName.value = ''
    Quantity.value = ""

}

const displayCart = (productname,quantity)=>{
    const cartContainer = document.getElementById("cartContainer")
    // console.log(cartContainer)
    const li = document.createElement('li')
    li.innerHTML=`
        ${productname} : ${quantity}
    `
    cartContainer.append(li)
}



const getProductLocalStorage = ()=>{
    let cart = {}
    const cartProduct = localStorage.getItem("cart")
    if (cartProduct) {
        cart = JSON.parse(cartProduct)
    }
    return cart
}
const displayLocalStorage = ()=>{
    const cart = getProductLocalStorage()
    // console.log(cart);
    for(const product in cart){
        // console.log(product)
        // console.log(cart[product])
        displayCart(product,cart[product])
    }
}
const handleSetToLocalStorage = (name,quantity)=>{
    // console.log(name,quantity)
    // const person = {name: quantity}
    // localStorage.setItem("cart",JSON.stringify(person))
    const cart = getProductLocalStorage()
    // console.log(cart);
    cart[name] = quantity
    const cartString = JSON.stringify(cart)
    localStorage.setItem('cart',cartString)
}

displayLocalStorage()


// const person = {
//     name : "abir"
// }
// person['laptop'] = "HP"
// console.log(person)