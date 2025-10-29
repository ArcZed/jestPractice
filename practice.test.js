/* eslint-disable no-undef */
const mod = require(`./testPrac`)
const capitalize = mod.capitalize
const reverseString = mod.reverseString
const calculator = mod.calculator();
const caesarCipher = mod.caesarCipher;


//capitalize test
it("return string", () => {
    let testCase = ['whatever', 'i love life']
    let testResult = ['Whatever', 'I love life']
    testCase.forEach((str, index )=> {
        expect(capitalize(str)).toBe(testResult[index])
    })
    
})

it('return number', () => {
    expect(capitalize(6)).toBe(6)
})
//reverseString test
it('return string', () => {
    let testCase = ['whatever', 'ilovelife']
    let testResult = ['revetahw', 'efilevoli']
    testCase.forEach((str, index )=> {
        expect(reverseString(str)).toBe(testResult[index])
    })
})

it('return number', () => {
    expect(reverseString(6)).toBe(6)
})

//calculator test
    test("sum", () => {
        expect(calculator.add(2,3)).toBe(5)
        expect(calculator.add(0,0)).toBe(0)
        expect(calculator.add(-5, -5)).toBe(-10)
    })
    test('subtract', () => {
        expect(calculator.subtract(6,3)).toBe(3)
    })
    test('subtract', () => {
        expect(calculator.subtract(0,0)).toBe(0)
    })
    test('subtract', () => {
        expect(calculator.subtract(-5,-5)).toBe(0)
    })
    test('divideInt', () => {
        expect(calculator.divide(10,2)).toBe(5)
    })
    test('divide0', () => {
        expect(calculator.divide(10,1.55)).toBe(10/1.55)
    })
    test('divideFloat', () => {
        expect(calculator.divide(10,0)).toBe(Infinity)
    })
    test('multiplyInt', () => {
        expect(calculator.multiply(1,2)).toBe(2)
    })
    test('multiplyFloat', () => {
        expect(calculator.multiply(1.1,2.6)).toBe(1.1*2.6)
    })
    test('multiply0', () => {
        expect(calculator.multiply(10000,0)).toBe(0)
    })

//caesarCipher
test('no ciphering', () => {
    expect(caesarCipher('hahaha', 0)).toBe('hahaha')
}) 
test('return ciphered str', () => {
    expect(caesarCipher('abc', 3)).toBe('xyz')
})
test('return itself', () => {
    expect(caesarCipher('abc', 26)).toBe('abc')
})
test('case preservation', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr')
})
test('punctuation', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!')
})
