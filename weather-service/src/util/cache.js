/* In memory cache implementation */
import {obj} from 'iblokz-data';

const cache = {};

export const read = path => (console.log(cache, obj.sub(cache, path)), obj.sub(cache, path));

export const store = (path, data) => (Object.assign(cache, obj.patch(cache, path, data)), data);

export default {
  read,
  store
}
