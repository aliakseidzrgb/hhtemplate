Wallet
======

Backend for a wallet: NestJS + Prisma + GraphQL + Docker.

The full task description is provided separately. You are responsible for
everything in your final repository, including what came with this template.

Before submitting, answer every `<!-- OWNER: ... -->` block in
[`DECISIONS.md`](DECISIONS.md) yourself, in your own words.


## Getting started

```bash
make up     # docker compose up (database + app replicas behind nginx)
make down   # stop and remove containers and volumes
```

Alice 
{
  "data": {
    "user": {
      "accounts": [
        {
          "amount": "0",
          "currency": "GBP",
          "id": 104,
          "userId": 1,
          "outgoing": []
        },
        {
          "amount": "0",
          "currency": "USD",
          "id": 101,
          "userId": 1,
          "outgoing": [
            {
              "createdAt": "2026-01-05T18:00:00.000Z",
              "amount": 45.67
            },
            {
              "createdAt": "2026-01-06T03:00:00.000Z",
              "amount": 45.67
            },
            {
              "createdAt": "2026-01-20T14:00:00.000Z",
              "amount": 199.99
            },
            {
              "createdAt": "2026-01-31T23:59:59.999Z",
              "amount": 20
            },
            {
              "createdAt": "2026-02-01T04:30:00.000Z",
              "amount": 12.34
            },
            {
              "createdAt": "2026-02-10T10:00:00.000Z",
              "amount": 33.33
            },
            {
              "createdAt": "2026-02-11T10:00:00.000Z",
              "amount": 33.33
            },
            {
              "createdAt": "2026-02-12T10:00:00.000Z",
              "amount": 33.33
            },
            {
              "createdAt": "2026-02-14T10:00:00.000Z",
              "amount": 150
            },
            {
              "createdAt": "2026-02-20T12:00:00.000Z",
              "amount": 1100
            },
            {
              "createdAt": "2026-03-05T10:00:00.000Z",
              "amount": 300
            },
            {
              "createdAt": "2026-03-06T10:00:00.000Z",
              "amount": 80
            },
            {
              "createdAt": "2026-03-07T10:00:00.000Z",
              "amount": 64.5
            },
            {
              "createdAt": "2026-03-08T10:00:00.000Z",
              "amount": 25
            },
            {
              "createdAt": "2026-03-09T10:00:00.000Z",
              "amount": 25
            },
            {
              "createdAt": "2026-12-01T08:00:00.000Z",
              "amount": 9.97
            },
            {
              "createdAt": "2026-01-10T12:00:00.000Z",
              "amount": 1000
            }
          ]
        },
        {
          "amount": "0",
          "currency": "USD",
          "id": 102,
          "userId": 1,
          "outgoing": [
            {
              "createdAt": "2026-03-20T12:00:00.000Z",
              "amount": 500
            },
            {
              "createdAt": "2026-04-01T12:00:00.000Z",
              "amount": 200
            }
          ]
        },
        {
          "amount": "0",
          "currency": "EUR",
          "id": 103,
          "userId": 1,
          "outgoing": [
            {
              "createdAt": "2026-02-22T10:00:00.000Z",
              "amount": 19.99
            },
            {
              "createdAt": "2026-02-23T10:00:00.000Z",
              "amount": 19.99
            },
            {
              "createdAt": "2026-02-24T10:00:00.000Z",
              "amount": 19.99
            },
            {
              "createdAt": "2026-03-26T10:00:00.000Z",
              "amount": 0.1
            },
            {
              "createdAt": "2026-04-02T10:00:00.000Z",
              "amount": 500
            }
          ]
        }
      ],
      "id": 1,
      "name": "Alice",
      "monthlyStats": [
        {
          "year": 2026,
          "month": 2,
          "income": "1012",
          "expenses": "59.97",
          "currency": "EUR",
          "count": 4
        },
        {
          "year": 2026,
          "month": 3,
          "income": "20.69",
          "expenses": "0.1",
          "currency": "EUR",
          "count": 3
        },
        {
          "year": 2025,
          "month": 12,
          "income": "2500.1",
          "expenses": "0",
          "currency": "USD",
          "count": 1
        },
        {
          "year": 2026,
          "month": 1,
          "income": "2550.4",
          "expenses": "311.33",
          "currency": "USD",
          "count": 8
        },
        {
          "year": 2026,
          "month": 2,
          "income": "226.77",
          "expenses": "1212.33",
          "currency": "USD",
          "count": 10
        },
        {
          "year": 2026,
          "month": 3,
          "income": "2500.1",
          "expenses": "469.5",
          "currency": "USD",
          "count": 5
        },
        {
          "year": 2026,
          "month": 12,
          "income": "0",
          "expenses": "9.97",
          "currency": "USD",
          "count": 1
        }
      ]
    }
  }
}

Bob

{
  "data": {
    "user": {
      "accounts": [
        {
          "amount": "0",
          "currency": "USD",
          "id": 201,
          "userId": 2,
          "outgoing": [
            {
              "createdAt": "2026-02-15T10:00:00.000Z",
              "amount": 75.25
            },
            {
              "createdAt": "2026-01-20T10:00:00.000Z",
              "amount": 250
            },
            {
              "createdAt": "2026-02-18T12:00:00.000Z",
              "amount": 500
            },
            {
              "createdAt": "2026-03-01T07:59:59.999Z",
              "amount": 88.88
            },
            {
              "createdAt": "2026-03-10T10:00:00.000Z",
              "amount": 400
            },
            {
              "createdAt": "2026-03-15T10:00:00.000Z",
              "amount": 0.1
            },
            {
              "createdAt": "2026-03-16T10:00:00.000Z",
              "amount": 0.1
            },
            {
              "createdAt": "2026-03-17T10:00:00.000Z",
              "amount": 0.1
            },
            {
              "createdAt": "2026-03-18T10:00:00.000Z",
              "amount": 60
            },
            {
              "createdAt": "2026-04-20T10:00:00.000Z",
              "amount": 400
            }
          ]
        },
        {
          "amount": "0",
          "currency": "EUR",
          "id": 202,
          "userId": 2,
          "outgoing": [
            {
              "createdAt": "2026-03-25T10:00:00.000Z",
              "amount": 0.7
            },
            {
              "createdAt": "2026-02-19T10:00:00.000Z",
              "amount": 200
            }
          ]
        },
        {
          "amount": "0",
          "currency": "EUR",
          "id": 203,
          "userId": 2,
          "outgoing": [
            {
              "createdAt": "2026-03-02T10:00:00.000Z",
              "amount": 33.33
            },
            {
              "createdAt": "2026-03-01T10:00:00.000Z",
              "amount": 50
            }
          ]
        }
      ],
      "id": 2,
      "name": "Bob",
      "monthlyStats": [
        {
          "year": 2026,
          "month": 2,
          "income": "460",
          "expenses": "0",
          "currency": "EUR",
          "count": 1
        },
        {
          "year": 2026,
          "month": 3,
          "income": "0.1",
          "expenses": "34.03",
          "currency": "EUR",
          "count": 3
        },
        {
          "year": 2026,
          "month": 1,
          "income": "1800",
          "expenses": "250",
          "currency": "USD",
          "count": 2
        },
        {
          "year": 2026,
          "month": 2,
          "income": "125",
          "expenses": "575.25",
          "currency": "USD",
          "count": 3
        },
        {
          "year": 2026,
          "month": 3,
          "income": "10",
          "expenses": "549.18",
          "currency": "USD",
          "count": 7
        },
        {
          "year": 2026,
          "month": 4,
          "income": "400",
          "expenses": "400",
          "currency": "USD",
          "count": 2
        }
      ]
    }
  }
}

Charlie

{
  "data": {
    "user": {
      "accounts": [
        {
          "amount": "0",
          "currency": "GBP",
          "id": 302,
          "userId": 3,
          "outgoing": []
        },
        {
          "amount": "0",
          "currency": "USD",
          "id": 301,
          "userId": 3,
          "outgoing": [
            {
              "createdAt": "2026-02-02T10:00:00.000Z",
              "amount": 125
            },
            {
              "createdAt": "2026-01-22T10:00:00.000Z",
              "amount": 77.77
            },
            {
              "createdAt": "2026-02-05T10:00:00.000Z",
              "amount": 120
            },
            {
              "createdAt": "2026-02-06T10:00:00.000Z",
              "amount": 120
            },
            {
              "createdAt": "2026-03-03T10:00:00.000Z",
              "amount": 5000
            }
          ]
        }
      ],
      "id": 3,
      "name": "Charlie",
      "monthlyStats": [
        {
          "year": 2026,
          "month": 1,
          "income": "1250",
          "expenses": "77.77",
          "currency": "USD",
          "count": 3
        },
        {
          "year": 2026,
          "month": 2,
          "income": "0",
          "expenses": "365",
          "currency": "USD",
          "count": 3
        },
        {
          "year": 2026,
          "month": 3,
          "income": "120",
          "expenses": "0",
          "currency": "USD",
          "count": 1
        }
      ]
    }
  }
}