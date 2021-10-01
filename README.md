# graphql-api-gateway

GraphQL API gateway with Apollo Server

## Tech Stack

- Node.js / Express
- Jest for testing
- Docker support

## Getting Started

```bash
npm install
cp .env.example .env
npm run dev
```

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/items | List items (paginated) |
| GET | /api/items/:id | Get item by ID |
| POST | /api/items | Create item |
| PUT | /api/items/:id | Update item |
| DELETE | /api/items/:id | Delete item |
| GET | /health | Health check |

## Testing

```bash
npm test
```

## Docker

```bash
docker build -t graphql-api-gateway .
docker run -p 3000:3000 graphql-api-gateway
```

## License

MIT