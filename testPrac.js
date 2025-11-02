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

function shiftString (code, shiftFactor, isUpper) {
    if (code < 65 || (code > 90 && code < 97) || code > 122) return code
    
    let charCode = code + shiftFactor;
    
    if (isUpper) {
        if (shiftFactor > 0) return charCode > 90 ? (65 + (charCode - 90) - 1) : charCode
        else return charCode < 65 ? (90 - (65 - charCode ) + 1) : charCode
    }
    else {
        if (shiftFactor > 0) return charCode > 122 ? (97 + (charCode - 122) - 1) : charCode
        else return charCode < 97 ? (122 - (97 - charCode) + 1) : charCode
    }

}

function caesarCipher (str, shift) {
    let shiftFactor = shift % 26;

    if(shiftFactor == 0) return str

    let a = str.split('');
    let result = [];
    
    a.forEach((char) => {
        let code = char.charCodeAt(0)

        result.push(String.fromCharCode(shiftString(code, shiftFactor, char === char.toUpperCase())))
    })

    return result.join('').toString()
}

function analyzeArray (arr) {
    arr.sort((a,b) => a-b)
    let avg = (arr.reduce((sum, curr) => sum + curr,0)) / arr.length
    return {
        'average': Number.isInteger(avg) ? avg : Number.parseFloat(avg.toFixed(2)), 
            'min': arr[0],
            'max': arr[arr.length - 1],
            'length': arr.length
    }
}

module.exports = {capitalize,reverseString, calculator, caesarCipher, analyzeArray}