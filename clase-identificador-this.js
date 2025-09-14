
/*const house = {
    dogName: 'Fido',
    dogGreeting: function () {
        console.log(`Hi I'm`)
        console.log(`${this.dogName}`)
    }
}

house.dogGreeting()


//Enlace implicito, implicit binding

function dogGreeting() {
    console.log(`Hi I'm`)
    console.log(`${this.dogName}`)
}
const newHouse = {
    dogName:'Coconut',
}
dogGreeting.call(newHouse)

function newdogGreeting(owner, address) {
    console.log(`Hi I'm ${this.dogName} and I live with ${owner} on ${address}`)
}
const owner ='Lucy'
const address='Avenue 123'
newdogGreeting.call(newHouse,owner,address)

const owner = 'Lucy'
const address = 'Avenue 123'

function dogGreeting (owner, address){
    console.log(`Hi I'm ${this.dogName} and I live with ${owner} on ${address}`)
}

const newHouse = {
    dogName:'Coconut'
}

dogGreeting.call(newHouse, owner, address)

const necessaryValues = [owner,address]
dogGreeting.apply(newHouse, necessaryValues)

const bindingWithBind = dogGreeting.bind(newHouse, owner, address)
bindingWithBind()
*/