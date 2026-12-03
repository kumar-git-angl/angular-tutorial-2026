const { ApolloServer, gql } = require("apollo-server");
const { Pool } = require("pg");
require("dotenv").config();

// 1. Configure PostgreSQL Connection
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "angular_graphql",
  password: "1234",
  port: 5432,
});

// 2. Define GraphQL Schema (TypeDefs)
const typeDefs = gql`
  type Item {
    id: ID!
    name: String!
    quantity: Int!
  }

  type Query {
    getItems: [Item]
  }

  type Mutation {
    addItem(name: String!, quantity: Int!): Item
  }
`;

// 3. Define GraphQL Resolvers (Database queries)
const resolvers = {
  Query: {
    getItems: async () => {
      const res = await pool.query("select * from items");
      return res.rows;
    },
  },
  Mutation: {
    addItem: async (_, { name, quantity }) => {
      const res = await pool.query(
        "insert into items(name,quantity) values ($1, $2) RETURNING *",
        [name, quantity],
      );
      return res.rows[0];
    },
  },
};

// 4. Initialize and Start Apollo Server
const server = new ApolloServer({ typeDefs, resolvers });
server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`Server ready at ${url}`);
});
