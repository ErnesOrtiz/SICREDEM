/*const greeting = function (name) {
    return `Hi ${name}`
}*/

//Arrow function -explicit return
/*const newGreeting = (name) => {
    return `Hi ${name}`
}*/

//Arrow function -implicit return
/*const newGreeting = (name) => {return 'Hi ${name}'}
const newGreetingImplicitWithTwoParamateres = (name,lastName) => return `Hi ${name}`
*/
//lexical binding
const finctionalCharacter = {
    name: 'Uncle Ben',
    messageWithTraditionalFuncion: function(message){
        console.log(`${this.name} says: ${message}`)
    },
    messageWithArrowFunction: (message) => {
        console.log(`${this.name} says: ${message}`)
    }
}

finctionalCharacter.messageWithTraditionalFuncion('With Great Power comes Great Responsability')

finctionalCharacter.messageWithArrowFunction('Beware with Doctor Octopus')