# Veritabanı Kurulumu

## PostgreSQL Kurulumu

1. PostgreSQL'in yüklü olduğundan emin olun
2. Veritabanını oluşturun:
   ```sql
   CREATE DATABASE gunluk_db;
   ```

3. Schema'yı çalıştırın:
   ```bash
   psql -U postgres -d gunluk_db -f schema.sql
   ```

   Veya psql içinde:
   ```sql
   \i schema.sql
   ```

## Environment Variables

`.env` dosyasını oluşturun ve aşağıdaki değişkenleri ayarlayın:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=gunluk_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=7d
PORT=5000
```
