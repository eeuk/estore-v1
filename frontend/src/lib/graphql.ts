import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

export interface Product {
  id: string;
  databaseId: number;
  name: string;
  price: string;
  slug: string;
}

export const client = new ApolloClient({
  link: new HttpLink({
    uri: 'YOUR_WORDPRESS_URL/graphql', // Replace tomorrow
  }),
  cache: new InMemoryCache(),
});
