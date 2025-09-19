# Resilient Weather Service
- I've minimized the calls by caching the response data based on the current date and city name
- currently doesn't fail gracefully, I should impl. error code responses that the client understands for eg if there is not connection to the api or the data schema is not matched

## Context and Scope
1. & 3. - the 100 allowed requests per hour limits the amount of city weather data that can be adequately retrieved and cached - 100 for the first hour, 200 for the second. Furthermore the maximum possible requests per city exceeds what we can access during the whole day (25000 > 24000) even if we cache every hour. A better solution might be to explore other possible price options or implement a distributed caching workers (with different ips) that cache the weather data either in the beginning of the day or are spun up depending on the traffic. How exactly I'll need to do some research.

## Notes
I didn't have too much time during the week so the code is a bit minimal and a bit messy
