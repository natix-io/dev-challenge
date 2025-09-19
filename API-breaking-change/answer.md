# Handling API Breaking Changes 

### 1 What Is a Breaking Change?
A breaking change would be schema change that results in modified or missing endpoints in the json tree that have been changed during the api update and the clients depend on. For eq:
- renaming 'Weather' to 'hourly'
- deleting a property - Weather.condition
- switching up the structure - instead of dictionary on the root node we get the hourly weather conditions directly as an array


### 2 Coordinating Across Multiple Frontends
I've implemented a simple versioning in the weather-service example - it could reflect both the changes that we introduce and are introduced in the provider api. Each frontend/client would have their latest version of the api.

### 3 How to Catch Breaking Changes During Development
There could be a cron job that checks the schema and the endpoints of the api provider, daily, hourly etc ... depending on our need.
Maybe some kind of email or notification when there are changes.  


### 4 Policy for Releasing Changes
Migration script/query on each schema breaking change. There could be some kind of versioning in the database that would indicate which are the latest migrations that need to be processed. Automatic backups of the production data. Dev, Test & Staging environments. Different types of tests. Also I've implemented data integrity check services for different projects.


## 🧪 Acceptance Criteria
- Answer these four questions thoroughly – at least one paragraph each, maximum half a page.
- Provide practical examples from your own experience. Don’t just rely on ChatGPT’s first suggestion — dig deeper!
