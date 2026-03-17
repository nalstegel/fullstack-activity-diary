# ENGLISH
# Backend - Java Spring Boot API

The backend of the application handles communication with the PostgreSQL database via Spring Data JPA (Hibernate).

## 📦 Requirements for Local Setup
- **Java 21** or newer.
- Locally installed **PostgreSQL** on port `5432`.
- A created database named `aa_db_dnevnik_aktivnosti`.

## 🚀 Manual Setup

1. Open a terminal in the `backend` folder.
2. To start, use the provided *Maven Wrapper*, which automatically handles all dependencies:
   
    **Mac/Linux:**
    ./mvnw spring-boot:run

    **Windows:**
    mvnw spring-boot:run

3. The API will be available at: http://localhost:8080

## 🗄️ Database Configuration (application.properties)
The application expects the following settings:

- URL: jdbc:postgresql://localhost:5432/aa_db_dnevnik_aktivnosti
- User: postgres
- Password: admin123



###### ##### ###### ##### ##### ##### ##### #####




# SLOVENIAN
# Backend - Java Spring Boot API

Backend aplikacije skrbi za komunikacijo s PostgreSQL bazo preko Spring Data JPA (Hibernate).

## 📦 Zahteve za lokalni zagon
- **Java 21** ali novejša.
- Lokalno nameščen **PostgreSQL** na portu `5432`.
- Ustvarjena baza z imenom `aa_db_dnevnik_aktivnosti`.

## 🚀 Ročni zagon

1. Odprite terminal v mapi `backend`.
2. Za zagon uporabite priložen *Maven Wrapper*, ki avtomatsko poskrbi za vse odvisnosti:
   
   **Mac/Linux:**
   ./mvnw spring-boot:run

   **Windows:**
    mvnw spring-boot:run

3. API bo na voljo na: http://localhost:8080

# 🗄️ Konfiguracija baze (application.properties)

Aplikacija pričakuje naslednje nastavitve:

- URL: jdbc:postgresql://localhost:5432/aa_db_dnevnik_aktivnosti
- User: postgres
- Password: admin123