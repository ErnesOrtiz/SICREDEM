const personalizedMessage = () => 'Goodbye everbody'

function Rocket (name, ownMessage){
    this.name = name
    this.launchMessage = ownMessage
}

const falcon9Rocket = new Rocket ('Falcon 9', personalizedMessage)
const falconHeavyRocket = new Rocket ('Falcon Heavy', personalizedMessage)
console.log(falcon9Rocket.name)
console.log(falcon9Rocket.launchMessage())

const RocketWithArrowFunction = () => ({
    name:name, 
    launchMessage: ownMessage
})

const personalizedMessageforArrowFunctions = () => 'Succesful launch'
const falcon9Rocekt1 = RocketWithArrowFunction ('Falcon 9', personalizedMessageforArrowFunctions)

console.group(falcon9Rocekt1.name)
console.group(falcon9Rocekt1.launchMessage())