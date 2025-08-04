# Search Flights Endpoint

You get the `sessionId` which you can use in **searchIncomplete** endpoint.

## URL example

```
https://sky-scrapper.p.rapidapi.com/api/v2/flights/searchFlights?originSkyId=MIAA&destinationSkyId=NYCA&originEntityId=27536644&destinationEntityId=27537542&date=2025-07-25&returnDate=2025-07-30&cabinClass=economy&adults=2&sortBy=best&limit=10&currency=USD&market=en-US&countryCode=US


```

## Query Params

`originSkyId` \* _(required)_

```
MIAA
```

`destinationSkyId` \* _(required)_

```
NYCA
```

`originEntityId` \* _(required)_

```
27536644
```

`destinationEntityId` \* _(required)_

```
27537542
```

`date` \* _(required)_ Format: **YYYY-MM-DD**

```
2025-07-25
```

`returnDate` _(optional)_ Format: **YYYY-MM-DD**

```
2025-07-30
```

`cabinClass` _(optional)_

```
economy
```

`adults` _(optional)_

```
2
```

`childrens` _(optional)_ Default value: **0**

```

```

`infants` _(optional)_ Default value: **0**

```

```

`sortBy` _(optional)_

```
best
```

`limit` _(optional)_

```
10
```

`carriersIds` _(optional)_

```

```

`currency` _(optional)_

```
USD
```

`market` _(optional)_

```
en-US
```

`countryCode` _(optional)_

```
USD
```
