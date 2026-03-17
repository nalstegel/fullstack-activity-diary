# ENGLISH
# Activity Diary - Full-Stack Application

Full-stack web application for logging and managing daily activities, developed as an internship assignment. The application enables adding, editing, deleting, and searching for activities (CRUD).

## 🚀 Additional (Bonus) Functionalities
Along with the core requirements from the instructions, I have included the following advanced concepts in the project:
1. **Real Relational Database:** Instead of in-memory storage (H2/list), the application uses **PostgreSQL**.
2. **External API Integration:** Added a smart weather widget (Open-Meteo API) that reads the current weather and suggests an appropriate activity based on temperature/conditions.
3. **Containerization (Docker):** The entire system (database, backend, frontend) is packaged into Docker containers for easier and faster startup without manual environment setup.
4. **Analytics (Dashboard):** A built-in dashboard processes data from the database in real-time. It automatically calculates total time spent and performs grouping and summation by individual categories and days.
5. **Data Normalization and UX:** To ensure clean data for statistics (preventing typos and duplicates), category input is locked to a dropdown list, and the overall design follows modern UI/UX guidelines (responsive cards, "pill" designs, custom scrollbars).

## 🛠️ Tech Stack
- **Frontend:** React.js, HTML/CSS
- **Backend:** Java Spring Boot, Maven, Hibernate (JPA)
- **Database:** PostgreSQL
- **DevOps:** Docker, Docker Compose

## ⚙️ Setup Instructions

Since the project includes a real PostgreSQL database, there are **two ways** to run the application.

### OPTION A: Running with Docker (Recommended and Fastest)
If you have Docker Desktop installed, you do not need to manually install the database, Java, or Node.js.
1. Ensure that ports `8080` (Java), `5173` (React), and `5432` (Postgres) are available.
2. In the project root directory (where `docker-compose.yml` is located), open a terminal and run:
   docker-compose up --build
3. Wait for the containers to build and start.
4. Open your browser at: http://localhost:5173

### OPTION B: Manual Setup (In Accordance with Basic Instructions)
If you wish to run the project manually, please read the specific instructions in the subfolders:

- **Frontend:**
To run the frontend, go to the frontend folder and read frontend/README.md.
- **Backend:**
To run the backend, go to the backend folder and read backend/README.md.



###### ##### ###### ##### ##### ##### ##### #####




# SLOVENIAN
# Dnevnik aktivnosti (Activity Diary) - Full-Stack Aplikacija

Full-stack spletna aplikacija za beleženje in upravljanje dnevnih aktivnosti. Aplikacija omogoča dodajanje, urejanje, brisanje in iskanje aktivnosti (CRUD).

## 🚀 Dodatne (Bonus) funkcionalnosti
Poleg osnovnih zahtev iz navodil sem v projekt vključil še naslednje napredne koncepte:
1. **Prava relacijska baza podatkov:** Namesto shranjevanja v pomnilnik (H2/seznam), aplikacija uporablja **PostgreSQL**.
2. **Integracija zunanjega API-ja:** Dodan je pametni vremenski vtičnik (Open-Meteo API), ki prebere trenutno vreme in glede na temperaturo/razmere/čas predlaga ustrezno aktivnost.
3. **Kontejnerizacija (Docker):** Celoten sistem (baza, zaledje, čelni del) je zapakiran v Docker kontejnerje za lažji in hitrejši zagon brez ročnega nameščanja okolja.
4. **Analitika (Dashboard):** Vgrajena je nadzorna plošča, ki v realnem času procesira podatke iz baze. Avtomatsko izračunava skupni porabljen čas, ter vrši združevanje in seštevanje po posameznih kategorijah in dnevih.
5. **Normalizacija podatkov in UX:** Za zagotavljanje čistih podatkov za statistiko je vnos kategorij zaklenjen na spustni seznam, celoten dizajn pa sledi modernim UI/UX smernicam (odzivne kartice, "pill" dizajni, prilagojeni drsniki).

## 🛠️ Tehnološki sklad (Tech Stack)
- **Frontend:** React.js, HTML/CSS
- **Backend:** Java Spring Boot, Maven, Hibernate (JPA)
- **Podatkovna baza:** PostgreSQL
- **DevOps:** Docker, Docker Compose

## ⚙️ Navodila za zagon

Ker ima projekt dodano pravo PostgreSQL bazo, imate na voljo **dva načina** zagona aplikacije.

### MOŽNOST A: Zagon z Dockerjem (Priporočeno in najhitrejše)
Če imate nameščen Docker Desktop, vam ni treba ročno nameščati baze, Jave ali Node.js.
1. Prepričajte se, da so porti `8080` (Java), `5173` (React) in `5432` (Postgres) prosti.
2. V korenski mapi projekta (kjer se nahaja `docker-compose.yml`) odprite terminal in zaženite:
   docker-compose up --build
3. Počakajte, da se kontejnerji zgradijo in zaženejo.
4. Odprite brskalnik na naslovu: http://localhost:5173

### MOŽNOST B: Ročni zagon (Skladno z osnovnimi navodili)

Če želite projekt zagnati ročno, prosim preberite specifična navodila v podmapah:

- **Frontend:**
Za zagon čelnega dela pojdite v mapo frontend in preberite frontend/README.md.
- **Backend:** 
Za zagon zaledja pojdite v mapo backend in preberite backend/README.md.