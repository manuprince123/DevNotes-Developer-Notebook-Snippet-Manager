# 📝 DevNotes — Developer Notebook & Snippet Manager

A full-stack, responsive note-taking application designed for developers to store, search, tag, and organize programming snippets, algorithms, and technical references.

![DevNotes Hero Banner](assets/hero_banner.png)

---

## ⚡ Key Features

*   **Comprehensive Code Vault:** Store code snippets across 8 supported languages with dedicated category tagging.
*   **Stats Dashboard:** Real-time metrics breakdown, highlighting your total notes, favorites, pinned items, and language distribution.
*   **Smart Search & Filters:** Live full-text search across titles, descriptions, code blocks, and tag elements with a 400ms query debounce.
*   **Intuitive UI Interactions:** Add/remove favorite stars, pin key references to the top, copy snippet codes in a single click, and toggle dark/light theme preferences.
*   **Paginated & Sorted Feeds:** Seamless sorting by date, title, or language with flexible pagination sizing.
*   **Toast Notifications:** Real-time feedback overlay for operations (save, edit, delete, pin, copy).

---

## 🛠️ Technology Stack

| Frontend Layer | Backend Layer | Database & Config |
| :--- | :--- | :--- |
| **React 19** & **TypeScript** | **Java 17** & **Spring Boot 3** | **MongoDB** (database: `devnotes_db`) |
| **Vite** (Bundler & Proxy Server) | **Spring Data MongoDB** | **Lombok** (Boilerplate reduction) |
| **Tailwind CSS** (Custom theme configuration) | **Spring Web** & **Spring Validation** | **Spring Boot Starter Validation** |
| **React Hook Form** & **Zod** (Form validations) | **SLF4J Logging** | **CORS Configuration** (Allowed origins) |

---

## 📸 Screenshots

### Notes Feed View
Comprehensive grid display containing language badges, category tags, tag lists, favorite stars, and action items.
![Notes Grid View](assets/notes_list.png)

### Create Note Editor
Validated creation form displaying the syntax-styled custom code box, keyword tags manager, and toggles.
![Create Note Editor](assets/create_note.png)

---

## 🚀 Getting Started

### Prerequisites
*   **Java SE Development Kit (JDK) 17+**
*   **Node.js v18.0.0+**
*   **Maven 3.8.0+** (or use the configured Maven wrapper)
*   **MongoDB Community Edition** (configured to run locally on port `27017`)

---

## 🗄️ Database Setup & Initiation

1.  Download and install MongoDB from [MongoDB Downloads](https://www.mongodb.com/try/download/community).
2.  Start the service locally:
    ```bash
    # macOS (via Homebrew)
    brew services start mongodb-community

    # Linux (systemd)
    sudo systemctl start mongod

    # Windows (Command Prompt as Admin)
    net start MongoDB
    ```
3.  The database `devnotes_db` and collection `notes` are created automatically on first use.

---

## 🔧 Backend Setup (`/backend`)

1.  Navigate into the backend project root:
    ```bash
    cd backend
    ```
2.  Launch the Spring Boot development server:
    ```bash
    mvn spring-boot:run
    ```
    *Alternatively, package the JAR and execute directly:*
    ```bash
    mvn clean package -DskipTests
    java -jar target/devnotes-backend-1.0.0.jar
    ```
3.  The API port will bind to **`http://localhost:8080`**.

---

## 🎨 Frontend Setup (`/frontend`)

1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the Vite development server:
    ```bash
    npm run dev
    ```
4.  Access the web application at **`http://localhost:5173`**. The Vite server includes an active API reverse proxy targeting the backend port `8080` to prevent CORS issues.

---

## 📁 Project Directory Structure

```text
DevNotes/
├── backend/
│   ├── src/main/java/com/devnotes/
│   │   ├── config/               # CORS Policy and Audit Configurations
│   │   ├── controller/           # REST Layer endpoints
│   │   ├── dto/                  # NoteRequestDTO, NoteResponseDTO, DashboardDTO
│   │   ├── exception/            # Custom ResourceNotFoundException and global handler
│   │   ├── model/                # MongoDB @Document mapped entities
│   │   ├── repository/           # Repository queries (custom @Query implementation)
│   │   ├── service/              # Service Interfaces & Implementations
│   │   └── DevNotesApplication.java
│   └── pom.xml
│
└── frontend/
    ├── src/
    │   ├── components/           # Navbar, Sidebar, NoteCard, CodeEditor, ConfirmModal, Pagination
    │   ├── context/              # ToastContext, ThemeContext
    │   ├── hooks/                # useNotes, useDebounce, usePagination
    │   ├── layouts/              # MainLayout wrapper
    │   ├── pages/                # Dashboard, Notes, CreateNote, EditNote, ViewNote, Favorites, Settings
    │   ├── services/             # Axios instance configurations and noteService handlers
    │   ├── types/                # note.ts strict type mappings and constant mappings
    │   ├── App.tsx               # Client router configurations
    │   ├── index.css             # Tailwind base styles, custom scrollbars, utility styles
    │   └── main.tsx              # Render root
    ├── vite.config.ts
    └── tailwind.config.js
```

---

## 🌐 API Specifications & Endpoints

### Notes REST Controllers

| Method | Endpoint | Query Parameters / Usage |
| :--- | :--- | :--- |
| **`POST`** | `/api/notes` | Create a new Note snippet (expects request body DTO) |
| **`GET`** | `/api/notes` | Get list of notes (`?page=0&size=10&sortBy=createdAt&direction=desc`) |
| **`GET`** | `/api/notes/{id}` | Retrieve details of a specific note |
| **`PUT`** | `/api/notes/{id}` | Update title, description, code, tags, and status variables |
| **`DELETE`**| `/api/notes/{id}` | Permanently delete note by database ID |
| **`GET`** | `/api/notes/search` | Search titles, description, code, tags (`?keyword=spring`) |
| **`GET`** | `/api/notes/language/{lang}` | Filter notes by language (e.g. `/api/notes/language/TypeScript`) |
| **`GET`** | `/api/notes/category/{cat}` | Filter notes by category (e.g. `/api/notes/category/Backend`) |
| **`PATCH`**| `/api/notes/{id}/favorite`| Toggle favorite boolean flag |
| **`PATCH`**| `/api/notes/{id}/pin` | Toggle pin boolean flag |

### Dashboard Analytics

| Method | Endpoint | Details |
| :--- | :--- | :--- |
| **`GET`** | `/api/dashboard` | Aggregates database numbers to return overall stats structure |

#### Expected Dashboard JSON Response:
```json
{
  "totalNotes": 120,
  "favorites": 25,
  "pinned": 8,
  "java": 40,
  "typescript": 20,
  "python": 15,
  "javascript": 12,
  "cpp": 8,
  "sql": 10,
  "html": 5,
  "css": 10
}
```

---

## 🔒 Form Validations

*   **`title`:** Must not be blank (maximum: 150 characters)
*   **`description`:** Must not be blank (maximum: 1000 characters)
*   **`code`:** Must not be blank
*   **`language`:** Selected from: `Java`, `Python`, `JavaScript`, `TypeScript`, `C++`, `SQL`, `HTML`, `CSS`
*   **`category`:** Selected from: `Algorithm`, `Frontend`, `Backend`, `Database`, `Interview`, `DSA`, `AI`, `Miscellaneous`
*   **`tags`:** Optional string arrays.

---

## 🤝 Key Design & Architecture Patterns

1.  **Separation of Concerns:** Distinct controller layer for handling requests, service layer implementing rules, repository querying database layer, and separate request/response DTO structures.
2.  **Constructor Dependency Injection:** Safe, compile-time checked component injection utilizing `@RequiredArgsConstructor`.
3.  **Unified Error Protocol:** Structured JSON exceptions standardizing the response body fields (`status`, `message`, `timestamp`, `errors` map).
4.  **Database Audit Logging:** Automatic timestamps for `createdAt` and `updatedAt` tracking.
5.  **Strict Client Contracts:** Explicit TypeScript interfaces for all network responses to prevent run-time type issues.
