# Decisions

Why this project is built the way it is, in the owner's own words. Each
`<!-- OWNER: ... -->` block is for you to replace with your answer.

## Money type

Chosen: `amount` is `Float` / `DOUBLE PRECISION`.

<!-- OWNER: which type you store and return amounts as, and why; what the
README output would look like with the other option -->

it depends on the money with which we working with float may give us 67 good digits before and after the dot and depending on the exact currency this may be right and may be wrong for us. For some african currencies this will not be suitable. The float in fact is more perfomative than the double precision

## Primary keys and seed data

Chosen: `SERIAL` ids.

We will have the 2002 unique violation contraint error.
moved sequences futher 
for user from 1 till 11 not to have seeds at all because it is a bit troublesome to rewrite sql by my own hands


## Balance and available

looks like no need for us to have balance and available both for no reason.
It may be simple just to have balance at all from my side we will have less calculations.

## Monthly stats

Chosen: _not decided yet_

Db has the datatypes with timezone and without timezone and we can setup the timezone in its settings.
Our functions should make some adjustments for this.

1 first option was to convert every currency to 1 but it looked not correct for me and because of that i decided just to make calculations for every currencyy.
2 As i can see in the task required to have the general expence not the expence by account otherwise my solution would be different. To calculate expence and income for users there are some internal transfers between account and because of that we don't need to consider them as the expenses and i marked them with the flag isSelfTransfer to make the calculation for futher queries much simplier.
In my case income - successfull transfer to my account
expence - transactions that haven't failed (so here may be 2 ways only successfull and my case with the count of the held transactions so depends on the requirements.)

## Mutations and concurrency


So we have 1 db here and we should have some locks on the db level
CHECK >= 0 for the required column or some other locks
skip for update or etc.

## Nested data in GraphQL


I thought about it mb for 1 hour but in the end the final solution should depend on the usage of the exact query.If we take only info about the user most of the time there is no need in attaching like in my case all the time accounts and transactions and etc.
This should be done with the graphql ResolveField both for account and month thing so everything is dependable you know...


## Database initialization

Chosen: _not decided yet_

<!-- OWNER: how and where migrations run, what happens when two replicas
start at the same time, and how you would make them run exactly once -->
good question btw i need to think about this.
guess move out this process from the container and as i can see depending on the orm it is solved for some.


## Dockerfile

Chosen: _not decided yet_

<!-- OWNER: what ends up in the final image and why; its size and start
time -->


## Template conventions


i was told not to use ai so no need in touching this.


## What I delegated

Everything i wrote by myself
