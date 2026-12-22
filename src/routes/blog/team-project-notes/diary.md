# Notes on managing a team project

I am not going to focus on the software itself but rather on the journey it took us through.

For the past 9 months me and a team of 4 other friends have been working on project called Nomox. What started as a hackathon idea about utilizing data from smart city sensonrs quickly turned into an attempt at building a semantic conctxt layer above organization's data to enable conversational analytics. This whole post is not really focused on the technical execution but it should rather server as some sort of diary. The goal is to docuemnt our journey, name the mistkaes we made, the lessons we learned, evaluate the experiments we ran and ideally pass this experience in a compact way to someone else about to start / or starting their own project with a team. Please take it with a grain of salt as I will be talking about the project from manager / project owner POV. The ideas reflected here are my own and represent what I have learned. But the best way to learn something is to try and fail at it, not just read about it. And that's exactly what we did

## Setting the stage

The whole story starts during an open data hackathon 2025 at Olomouc. We came in 3rd but managed to win 2 special prizes - one for the best utilization of sensoric data and one for the best business potential. This motivated us and we immediatelly decided to pursue this even further. The initial project focused on joining live senzoric data with open data from czech catalog and enabling their usage through dedicated city portal (in this case Olomouc). BUt the models were hallucinating too much and they had the data but did not know the semantics of them. We initally wanted to target b2g sector but ultimately did a complete 360 and decided on building the actual semantic layer. This was the end of 2025 and semantic layers were just starting to gain traction. We did not use our b2g contacts and headlessly started building a PoC of the product. It was also our first experience with presenting and pitching in front of a large audience.

```
lesson number 0:
ALWAYS start with a customer. even if they dont completely fit the product you are buulding, they will become your design partner. eventually accept that the product you will end up with may not and most likely will not be the same as the one you imagined in the start. rather succeed with a different product than die with the same vision you were unwilling to change for years.
```

Then came hackathon number 2 in Brno organized by KBC and Engeto. We came in 3rd again - the project was the PoC enhanced by an onboarding agent. The responses we received were great - from senior developers and from juniors alike. This was the moment we decided to try and make a startup out of the whole project. We did not have a customer, we had a clear technical definition of the problem we were trying to solve but could not describe the business benefits and outcomes. This was around March 2026. We were fiddling with the PoC for about 2 more months before we decided to start from scratch.

'''
lesson number 1:
start with problem definition business pov. not the technical one. they dont pay you for having cool tech, they pay your for solving problems
'''

## Starting from scratch

Since the system was not written in maintainable nor expandable way, we decided to start from scratch. We knew that our team performs well under pressure and we had a basic architecture thought through. So we decided to hold a day long mini hackathon to get the new codebase going. Multiple pizzas were consumed, multiple cokes were drank, but we did not have any standarts laid out. We also managed to ignore 2 core software developmet laws. We split the initially monorepo project into multiple repos for microservices (we definitely did not need them). This decision meant that our coding agents did not have the full view of the codebase and bringing the stack up was extremely complicated. We completely ignored Galls law. During the hackathon we managed to produce a ton of code but it took us a month to get the first end to end pipeline working.

```
lesson number 2:
when building microservices or modular monolith have data contracts established from the very start. otherwise you will end up with a broken system that does not manage to exchange a single message
```

### Galls law

- navazat s nasim kickoff hackathonem a velkyma ocima

### Conways law

- Your org chart shapes your architecture. We understood that later

## Hackathon kickoff

- velke oci a fotka?
- co nam to vlastne dalo?

---

## Project management

I assumed the role of project manager and project owner. We were all hyped up about being agile and quick but it did not last very long. Because we wanted to know how much time each of us was spending working on the system we inroduced time tracking with clockify. This did not help us at all. We thought that it would help us with sizing tickets (we went with tshirt methodic) and would ideally make work more predictable. Ultimately is was just another complexity in the development process.

```
lesson number 3:
agile needs stakeholders. dont do it for the sake of being industry standard
```

The team was made up of 5 students - 3 of them (including me at the time) had a part time job / internship aswel so our schedules were extremely unstable. Working wiht such team means that way more preparation and planning has to go into these meetings and thus leaving less time from an already very limited pool for actual development.

```
lesson number 4:
dont overload your team with ceremonies and processes they did not ask for. the primary function of dev is to create, not spend time in pointless meetings
```

Ultimately we settled on just having weekly syncs with tracking our work through Plane which is open source. Nowadays I would recommend linear for smallers teams because of agentic automations. In the era of agentic coding, estimating tickets sizes precisely does not provide much value. It is always a ballpark value. We should strive for assigning devs their unique domains / services so that they are their own bosses. If one dev owns the whole epic / story we eliminate teh hassle of onboarding new devs and devs syncing. They should ideally have as much business knowledge as possible in their respective domain and communicate with stakeholders. The role of project manager than becomes a coordinating one. Ideally devs should have as much business conetx without needing pm to be the shield / translation layer - with agentic development. Long gone are the days of blindly getting assigned tickets with no or very little context and just implementing them - this does not add value anymore as code prices are getting close to zero.

- Agile -> lower agile -> weekly syncs
- working with schedules
- time tracking
- PROC PODLE me agile v dobe ai nefunguje a proc bychom meli mit service scoped vyvoj
  - estimating velikosti je bullshit
  - proc bychom meli mit radeji delsi "sprinty" a delivery celych epiku patri jednomu cloveku
  - more on that v dalsim postu (viz Honza Koren post na linkedinu)
  - devs jdou blize businessu a rozhoduji, co se stavi. neresi pouze exekuci
- zminit pouziti plane a doporuceni linearu pro pravy agentic experience

## Writing specification

- co jsem udelal spatne -> nejde psat specifikace bez relnych stakeholders
- vysledkem je prilis genericky tool, ktery neresi konkretni problem
- zakaskovy software vs produkt
  - produkt ma byt genericky ale to neznamena, ze ho mame tvorit genericky bez partnera
  - bez stakeholders chybi prioritizace
- overscoping
  - I initially planned with things like kubernetes, SOC2, random performance metrics etc when not hacing a customer who would actually inist on them.
- We pitched to companies like Apify and Seznam. They confirmed the issue we were trying to solve but they went on their own.

## Architecture

- puvodni napad na microservices
  - problem s planovanym agentic vyvojem
  - prinaselo pouze komplexitu v deploymentu a udrzovani systemu
  - sluzby by skutecne nikdy nemohly byt micro
- prechod na mono repo po konverzaci s lidma z duvo ai
  - lepsi pro agentic vyvoj
- cca 3 tydny stravene jen na navrhu dev loopu.

## The slop machine aka postupna elovuce agentic vyvoje

- sandboxxing
- pi agents
- abusing e-infra
- zursili jsme code reviews

## Code reviews jsou bottleneck

- aneb proc jsou CR misto, kde se skutecne ukaze, zda jste "ai native"
- pushovali jsme features jako blazni, ale zustavalo tam od 5 lidi klidne 10 PRs otevrenych najednou
- test driven development je ideal, ale pozor na kvalitu a business relevanci ai testu
  - generuje testy, aby byly testy. ty casto ale nic negeneruji

## Merge trains a Mergify je must have pro agentic development

- github lacks it.

## Prace s dynamickym tymem

- jak resit motivaci, kdyz penize nejsou motivace. najit, co motivuje lidi

## Zmena reprezentace cele "ontologie" - znasilneni toho slova "Palantir level ontology"

- puvodne jsme meli reprezentaci s qdrantem (semantic search nad embedded assety / koncepty) a oxigraph -> serializace do postgresql
  - jak jsme se to rozhodli serizalizovat

## Business lekce, ktere jsme si odnesli

- na samostatny post
- fallacy of imaginary success
- pitching
- negativni clenove tymu
- ***

---
