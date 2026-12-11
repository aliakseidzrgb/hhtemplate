Кошелёк

Шаблон: https://github.com/hopeinframeworks/template-319

Создайте из него свой репозиторий кнопкой "Use this template" с шифрованием SHA-256 (не форк). В шаблоне могут иметься ошибки, которые Вы можете исправить.

Задание:

Реализуйте для GraphQL API запрос на подсчёт баланса в виде:
query {
user(name: "Alice") {
name
accounts {
currency
balance
available
transactions { amount createdAt }
}
monthlyStats {
month
income
expense
count
}
}
}

Реализуйте для GraphQL API мутации на:
- пополнение счёта;
- списание средств;
- перевод средств.

Требования:
- использование ИИ не допускается;
- выполненное задание должно быть production-ready и запускаться командой make up или docker compose up;
- одновременно должны работать сразу две реплики приложения;
- выполните запрос Query.user для пользователей Alice, Bob и Charlie и сохраните результат выполнения в README.md;
- обоснуйте свои решения в файле DECISIONS.md.

Выполненное задание необходимо предоставить в виде ссылки на Git-репозиторий.
