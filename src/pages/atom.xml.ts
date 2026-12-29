import { getPosts } from '../lib/site';
import { feed } from '../lib/feed';

export const GET = async () => feed('/atom.xml', await getPosts());
