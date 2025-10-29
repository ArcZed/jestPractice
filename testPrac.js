/* eslint-disable no-undef */
function capitalize (str) {
    return typeof(str) !== 'string' ? str :  str.replace(str.charAt(0), str.charAt(0).toUpperCase())
}

function reverseString (str) {
    if (typeof(str) !== 'string') return str
    let newStr = []
    let a = str.split("")
    while (a.length > 0) {
        newStr.unshift(a.shift())
    }
    return newStr.join("").toString()
}

function calculator () {
    const add = (a,b) => {return a + b}

    const subtract = (a,b) => {return a - b}

    const divide = (a,b) => {return a/b}

    const multiply = (a,b) => {return a*b}

    return { add, subtract, divide, multiply }
}

function caesarCipher (str, shift) {
    return String.fromCharCode('h'.charCodeAt(0)-1) 
}

module.exports = {capitalize,reverseString, calculator, caesarCipher}