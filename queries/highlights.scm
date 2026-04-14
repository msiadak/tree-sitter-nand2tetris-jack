[
  "class"
  "constructor"
  "function"
  "method"
  "field"
  "static"
  "var"
  "void"
  "let"
  "do"
  "if"
  "else"
  "while"
  "return"
] @keyword

(keyword_constant) @constant

(integer_constant) @number
(string_constant) @string

(class_name) @type
(type) @type

[
  (op)
  (unary_op)
] @operator

(var_name) @variable
(subroutine_name) @function

((_) (comment)) @comment
