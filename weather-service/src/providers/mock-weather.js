import { faker } from '@faker-js/faker';


const min = 11;
const max = 24;

export const read = city => ({
  result: (new Array(24)).fill({}).map((_, hour) => ({
    hour,
    temperature: `${
      Number.parseFloat(max - ((max - min) / 12 * Math.abs(hour - 12)), 2).toFixed(2)
    }°C`,
    condition: 'Clear'
  }))
});

export default {
  read
}
