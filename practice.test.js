/* eslint-disable no-undef */
const mod = require(`./testPrac`)
const capitalize = mod.capitalize
const reverseString = mod.reverseString
const calculator = mod.calculator();
const caesarCipher = mod.caesarCipher;
const analyzeArray = mod.analyzeArray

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
    expect(caesarCipher('xyz', 3)).toBe('abc')
})
test('shift over 26', () => {
    expect(caesarCipher('abc', 32)).toBe('ghi')
})
test('case preservation', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr')
})
test('punctuation', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!')
})
test('non-latin character', () => {
    expect(caesarCipher('{[|!,;')).toBe('{[|!,;')
})
test('negative shift factor', () => {
    expect(caesarCipher('abc', -5)).toBe('vwx')
})
test('negative shift factor for uppercase letter', () => {
    expect(caesarCipher('ABC', -5)).toBe('VWX')
})
test('high shift factor for capital letter', () => {
    expect(caesarCipher('XYZ', 10)).toBe('HIJ')
})

//analyzeArray function
test('return object', () => {
    let testArray = [
        [1,8,3,4,2,6],
        [32,1,6,8,3,623,2]
    ]

    let testResult = [
        {
            average: 4,
            min: 1,
            max: 8,
            length: 6
        },
        {
            average: 96.43,
            min: 1,
            max: 623,
            length: 7
        }
    ]
    testArray.forEach((arr, index) => {
        expect(analyzeArray(arr)).toEqual(testResult[index])
    })
})