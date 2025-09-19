import fs from 'fs';
import { fileURLToPath } from 'url';
import path, {dirname} from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

import express from 'express';
import jsonata from 'jsonata';
import moment from 'moment';

// util
import cache from './util/cache.js';

// providers
import mockWeatherProvider from './providers/mock-weather.js';

const TRANSFORMS_PATH = path.resolve(__dirname, 'transforms');

// app
const app = express();
const port = process.env.PORT ?? 3000;

app.get('/health', (req, res) => {
  res.status(200).send('');
})

/* response based on the task requirements */
/* data transformation provided by the jsonata library */
/* multiple api versions support */
/* caches the request to the provider api based on current date and city name */
const latestWeatherVersion = '1.0.0';
app.get('/weather{-:version}', (req, res) => jsonata(
  fs.readFileSync(path.resolve(TRANSFORMS_PATH, `weather-${req.params.version ?? latestWeatherVersion}.jsonata`)).toString('utf-8')
)
  .evaluate(cache.read([moment().format('YYYY-MM-DD'),req.query.city]) ?? cache.store([moment().format('YYYY-MM-DD'),req.query.city], mockWeatherProvider.read(req.query.city)))
  .then(data => res.status(200).json(data))
)

/* similar response but with additional info like min and max temperatures during the day */
const latestTodayVersion = '2.0.0';
app.get('/today{-:version}', (req, res) => jsonata(
  fs.readFileSync(path.resolve(TRANSFORMS_PATH, `today-${req.params.version ?? latestTodayVersion}.jsonata`)).toString('utf-8')
)
  .evaluate(cache.read([moment().format('YYYY-MM-DD'),req.query.city]) ?? cache.store([moment().format('YYYY-MM-DD'),req.query.city], mockWeatherProvider.read(req.query.city)))
  .then(data => res.status(200).json(data))
)

const server = app.listen(port, () => {
  console.log(`Weather service listening on port ${port}`)
});

export default app;
