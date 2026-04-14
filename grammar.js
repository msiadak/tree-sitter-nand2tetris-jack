/**
 * @file Jack high level language from the Nand2tetris course (https://nand2tetris.org)
 * @author msiadak
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: 'nand2tetris_jack',

  extras: ($) => [/\s/, $.comment],

  word: ($) => $.identifier,

  supertypes: ($) => [$.statement],

  conflicts: ($) => [[$.var_name, $.class_name]],

  rules: {
    // TODO: add the actual grammar rules
    source_file: ($) => $.class_declaration,

    comment: ($) => choice(seq('//', /.*/, '\n'), seq('/*', /.*/, '*/')),

    keyword: ($) =>
      choice(
        'class',
        'constructor',
        'function',
        'method',
        'field',
        'static',
        'var',
        'int',
        'char',
        'boolean',
        'void',
        'true',
        'false',
        'null',
        'this',
        'let',
        'do',
        'if',
        'else',
        'while',
        'return'
      ),

    symbol: ($) =>
      choice(
        '{',
        '}',
        '(',
        ')',
        '[',
        ']',
        '.',
        ',',
        ';',
        '+',
        '-',
        '*',
        '/',
        '&',
        '|',
        '<',
        '>',
        '=',
        '~'
      ),

    identifier: ($) => /[a-zA-Z_][a-zA-Z0-9_]*/,

    string_constant: ($) => /"[^\n"]*"/,

    integer_constant: ($) =>
      /3276[0-7]|327[0-5]\d|32[0-6]\d{2}|3[0-1]\d{3}|[1-2]\d{4}|[1-9]\d{0,3}|\d/,

    class_declaration: ($) =>
      seq(
        'class',
        $.class_name,
        '{',
        repeat($.class_var_declaration),
        repeat($.subroutine_declaration),
        '}'
      ),

    class_var_declaration: ($) =>
      seq(
        choice('static', 'field'),
        $.type,
        $.var_name,
        repeat(seq(',', $.identifier)),
        ';'
      ),

    type: ($) => choice('int', 'char', 'boolean', $.class_name),

    subroutine_declaration: ($) =>
      seq(
        choice('constructor', 'function', 'method'),
        choice('void', $.type),
        $.subroutine_name,
        '(',
        optional($.parameter_list),
        ')',
        $.subroutine_body
      ),

    parameter_list: ($) =>
      seq($.type, $.var_name, repeat(seq(',', $.type, $.var_name))),

    subroutine_body: ($) =>
      seq('{', repeat($.var_declaration), repeat($.statement), '}'),

    var_declaration: ($) =>
      seq('var', $.type, $.var_name, repeat(seq(',', $.var_name)), ';'),

    class_name: ($) => $.identifier,

    subroutine_name: ($) => $.identifier,

    var_name: ($) => $.identifier,

    statement: ($) =>
      choice(
        $.let_statement,
        $.if_statement,
        $.while_statement,
        $.do_statement,
        $.return_statement
      ),

    let_statement: ($) =>
      seq(
        'let',
        $.var_name,
        optional(seq('[', $.expression, ']')),
        '=',
        $.expression,
        ';'
      ),

    if_statement: ($) =>
      seq(
        'if',
        '(',
        $.expression,
        ')',
        '{',
        repeat($.statement),
        '}',
        optional(seq('else', '{', repeat($.statement), '}'))
      ),

    while_statement: ($) =>
      seq('while', '(', $.expression, ')', '{', repeat($.statement), '}'),

    do_statement: ($) => seq('do', $.subroutine_call, ';'),

    return_statement: ($) => seq('return', optional($.expression), ';'),

    expression: ($) => seq($.term, optional(seq($.op, $.term))),

    term: ($) =>
      choice(
        $.integer_constant,
        $.string_constant,
        $.keyword_constant,
        $.var_name,
        seq($.var_name, '[', $.expression, ']'),
        $.subroutine_call,
        seq('(', $.expression, ')'),
        seq($.unary_op, $.term)
      ),

    subroutine_call: ($) =>
      seq(
        optional(seq(choice($.class_name, $.var_name), '.')),
        $.subroutine_name,
        '(',
        $.expression_list,
        ')'
      ),

    expression_list: ($) => seq($.expression, repeat(seq(',', $.expression))),

    op: ($) => choice('+', '-', '*', '/', '&', '|', '<', '>', '='),

    unary_op: ($) => choice('-', '~'),

    keyword_constant: ($) => choice('true', 'false', 'null', 'this'),
  },
});
