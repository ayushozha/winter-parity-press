# Parity Press

Teach a list transformation with examples. Generate the same function in six programming languages without translating a prompt.

A specialist program synthesis baseline for integer list transformations. The solver first fits one integer affine function, then tries separate functions for odd and even inputs. Preview values come from the fitted model. Generated functions are text and require independent compilation and evaluation. The initial examples extend the public LangCode development problem T1-dev-0001 with illustrative pairs. Only this narrow task family is supported. The complete benchmark has many other families and requires a separate submission file.

## Running locally

From this folder run `python -m http.server 8040 --bind 127.0.0.1` and visit http://127.0.0.1:8040/. Run `node --test model.test.mjs` to check the model.

## Attribution

OpenAI Codex created the concept, code, tests and copy for Ayush Ojha. The interface uses original code-drawn graphics.

[LangCode 2027 · Multilingual Code Generation, Task 1](https://langcode2027.github.io/task1/)
