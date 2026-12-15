#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add       (adição)        -> a + b
 *   subtract  (subtração)     -> a - b
 *   multiply  (multiplicação) -> a * b
 *   divide    (divisão)       -> a / b (divisão por zero gera erro)
 *
 * Uso:
 *   node src/calculator.js <operação> <número1> <número2>
 *
 * Exemplos:
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js subtract 5 3   # 2
 *   node src/calculator.js multiply 4 3   # 12
 *   node src/calculator.js divide 10 2    # 5
 */

// Adição
function addition(a, b) {
  return a + b;
}

// Subtração
function subtraction(a, b) {
  return a - b;
}

// Multiplicação
function multiplication(a, b) {
  return a * b;
}

// Divisão
function division(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

// Módulo (resto da divisão)
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

// Exponenciação
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Raiz quadrada
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Não é possível calcular a raiz quadrada de um número negativo.');
  }
  return Math.sqrt(n);
}

// Mapeia os comandos da CLI para as funções
const operations = {
  add: addition,
  subtract: subtraction,
  multiply: multiplication,
  divide: division,
};

function usage() {
  return 'Uso: node src/calculator.js <add|subtract|multiply|divide> <número1> <número2>';
}

function main(args) {
  const [op, rawA, rawB] = args;

  if (args.length !== 3) {
    throw new Error(`Número de argumentos inválido.\n${usage()}`);
  }
  if (!Object.hasOwn(operations, op)) {
    throw new Error(`Operação desconhecida: "${op}".\n${usage()}`);
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA.trim() === '' || rawB.trim() === '' || !Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error('Os operandos devem ser números válidos.');
  }

  return operations[op](a, b);
}

if (require.main === module) {
  try {
    console.log(main(process.argv.slice(2)));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

module.exports = { addition, subtraction, multiplication, division, modulo, power, squareRoot };
