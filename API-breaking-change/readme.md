

# Handling API Breaking Changes 


Imagine you’re designing and maintaining an internal or public-facing **Weather API**. A basic version of the response looks like:

```
{
  "Weather": [
    { "hour": 0, "temperature": "18", "condition": "Clear" },
    { "hour": 1, "temperature": "17", "condition": "Clear" },
    ...
    { "hour": 23, "temperature": "16", "condition": "Cloudy" }
 ]
}
```

 Assumming this is the first published contract is consumed by multiple frontend apps already we need to introduced a change. please answer to these questions:
 

### 1 What Is a Breaking Change?

Provide examples of what would constitute a **breaking change** to this API response for the frontends that are using tihs endpoints. provide at least 3 example.

Breaking change in an API will be a change that will cause the client code to not work or to behave differently in an unexpected way

1) changing the type of a field
{ "hour": 0, "temperature": "18", "condition": ["Clear", "Windy"] },
Here we change the type of the field "condition" from string to array. This will eventually break JS logic or at least cause a FE to dispaly smt like ["Clear", "Windy"] as a plaintext.

2) changing the structure of the response
"Weather": 
  { "Hourly": [
    { "hour": 0, "temperature": "18", "condition": "Clear" },
    { "hour": 1, "temperature": "17", "condition": "Clear" },
    ...
    { "hour": 23, "temperature": "16", "condition": "Cloudy" }
 ]
 "Daily":
    { "day": 0, "temperature": "18", "condition": "Clear" },
    { "day": 1, "temperature": "17", "condition": "Clear" },
    ...
    { "day": 23, "temperature": "16", "condition": "Cloudy" }}

    In the same time being a nice improvement to our API to provide both hourly and daily forecast if we change the responde payload like this will break client code because there will be code like Weather.ForEach() and this will badly fail at runtime

  3) remove a field
    { "time": "12:00:00", "temperature": "18", "condition": "Clear" },
    We decide to represent hour time in our system as full timestamp instead of hour. This will fail at runtime
  


### 2 Coordinating Across Multiple Frontends

You have **multiple frontend clients** some update imidiately and some take their update only every 1–2 months.
**How would you handle an API schema change across all of them safely?**

The most robust option on brekaing change is to intruduce api/v2 and continue to support api/v1 until every client has moved to v2/. In reality you know if there are any clients still on v1 only if you have control over them (ofc having metrics you can discover when there is no traffic through v1 api and just drop it) If you have a public API and you want to drop support for v1 you can mark v1 as depricated and place end of support deadline in the future.

### 3 How to Catch Breaking Changes During Development

Describe how a team can **detect breaking changes early**, in your experince. please elaburate.

In my experience having control over both FE and BE API means I can have e2e test which I run on every code change and it will fail upon breaking change. 

very convinient way to follow if my server complies with and API schema is defining OpenAPI schema. You can generate server side models and interfaces and use them. Additionaly I've been using schemathesis (https://schemathesis.io/) which basically tests a server against open api schema.

There are also tools that rely on clients declaring contracts they depend on but i have no experience with any.


### 4 Policy for Releasing Changes

What internal **policy/process** was established to manage schema changes safely, in your previous team?

Several times we released v2 api along with legacy v1 api and supporting both. We used heavily openapi schemas and generated stubs. Also e2e tests and schemthesis.


## 🧪 Acceptance Criteria
- Answer these four questions thoroughly – at least one paragraph each, maximum half a page.
- Provide practical examples from your own experience. Don’t just rely on ChatGPT’s first suggestion — dig deeper!





