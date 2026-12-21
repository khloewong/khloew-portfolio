// Shared by the English and Chinese page files: which pages exist.
import { areas } from './categories.js';

export const areaPaths = () => areas.map((a) => ({ params: { area: a.slug }, props: { area: a } }));
