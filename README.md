# RealProps — Simple CRUD for Properties (Estates)

A sample CRUD system for managing property listings with:

- Backend: Spring Boot REST API (JPA + MySQL)
- Frontend: Vanilla HTML + JS (Fetch API)
- Local testing: Docker Compose
- Deployment: guidance for AWS (ECR + ECS Fargate + RDS)

**Note:** Variable and class names were intentionally customized (Estate, cost, location, etc.) to differ from common tutorials.

## Project structure

```
/ (root)
  pom.xml
  Dockerfile
  docker-compose.yml
  src/main/java/...      (Spring Boot backend)
  src/main/resources/application.properties
  frontend/
    index.html
    app.js
    styles.css
  README.md
```

## How to run locally (quick)

### Option A — Using Docker Compose (local MySQL + app)
```bash
docker-compose up --build
# Backend => http://localhost:8080
# Frontend => open frontend/index.html in your browser (set window.API_BASE if needed)
```

### Option B — Run with MySQL locally
1. Create a MySQL database `realpropdb`
2. Set environment variables or edit `application.properties`
3. Build and run:
```bash
mvn clean package
java -jar target/realprops-0.0.1-SNAPSHOT.jar
```

## API endpoints
- `POST /api/estates` — create
- `GET /api/estates` — list all
- `GET /api/estates/{id}` — get one
- `PUT /api/estates/{id}` — update
- `DELETE /api/estates/{id}` — delete

Example using `curl`:
```bash
curl -X POST http://localhost:8080/api/estates -H "Content-Type: application/json" -d '{"location":"My city","cost":120000.0,"area":85.5,"details":"Nice view"}'
```

## Deployment guidance (AWS) — high level
Goal: Backend (container) and DB run on separate servers/services.

### 1) Create a MySQL RDS instance
- Open AWS Console -> RDS -> Create database -> MySQL
- Choose instance class, storage and public accessibility according to your needs
- Note the endpoint, username and password

### 2) Build and push backend image to ECR
```bash
# create ECR repo
aws ecr create-repository --repository-name realprops --region us-east-1

# build and push (using AWS CLI login)
$(aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account>.dkr.ecr.us-east-1.amazonaws.com)
docker build -t realprops .
docker tag realprops:latest <account>.dkr.ecr.us-east-1.amazonaws.com/realprops:latest
docker push <account>.dkr.ecr.us-east-1.amazonaws.com/realprops:latest
```

### 3) Run backend on ECS Fargate (or EC2)
- Create a task definition pointing to the pushed image
- Set environment variables: `DB_URL=jdbc:mysql://<RDS_ENDPOINT>:3306/realpropdb?useSSL=false&serverTimezone=UTC`, `DB_USER`, `DB_PASS`
- Create a service (Fargate), associate with a cluster and a load balancer (optional)
- Ensure security groups allow backend -> RDS on port 3306 and public access if needed

### 4) Frontend hosting
- For simplicity, host `frontend/` on S3 + CloudFront or serve statically from any webserver. Set `window.API_BASE` in a small script to point to your backend domain.

## Optional enhancements (extra credit)
- Add pagination with `Pageable` in Spring Data JPA
- Add search endpoints (by location, price range)
- Add authentication (Spring Security)
- Add unit and integration tests
- Use DTOs and MapStruct for clearer separation

## Class overview
- `com.arep.taller.model.Estate` — JPA entity representing a property
- `com.arep.taller.repository.EstateRepo` — JPA repository
- `com.arep.taller.service.EstateService` — business logic
- `com.arep.taller.controller.EstateController` — REST endpoints
- `com.arep.taller.exception.*` — error handling

## Testing the system
1. Start app
2. Use frontend `frontend/index.html` or tools like Postman / curl to exercise CRUD
3. Take screenshots and record a short demo video (screen capture) showing create/read/update/delete flows

---

If you want, I packaged everything into a zip so you can download and run it locally. I can also:
- Add pagination & search
- Add an example GitHub Actions workflow to build/push Docker image to ECR
- Create a short deployment script for AWS CLI

Dime si quieres que haga alguno de esos ahora ;)

## Run from VS Code (one-click)

If you use VS Code with the Java extension pack installed, there are ready-made tasks/configs in `.vscode/`:

- Open the project folder in VS Code.
- To build: Run the task **Tasks: Run Task -> maven: package** or press Ctrl+Shift+B (if configured).
- To run directly: Run the debug configuration **Launch Spring Boot (RealProps)** from the Run view (green ▶️).
  - This will run the main class `com.arep.taller.RealPropsApplication` and set env vars for DB (you can edit them in `.vscode/launch.json`).
- Alternatively run the included task **maven: spring-boot run** to start the app via Maven in the integrated terminal.
