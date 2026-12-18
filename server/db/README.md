# Tesla Mart database

The API creates the schema and seeds the product catalog automatically when the database is empty
(`DB_AUTO_INIT=true`, the default).

Manual setup:

```bash
psql -d teslamart -f schema.sql
psql -d teslamart -f seed.sql
```

Or run `npm run db:init` from the repository root. `schema.sql` drops and recreates all tables, so
only run it against a database whose data you can discard.
