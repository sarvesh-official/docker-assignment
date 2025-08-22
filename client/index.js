import Express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = Express();

app.use(Express.json());
app.use(Express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(Express.static(path.join(__dirname, "pages")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "pages", "index.html"));
});

app.get("/api/config", (req, res) => {

    const host = req.headers.host.split(':')[0];
    
    const backendUrl = process.env.BACKEND_URL 
        ? process.env.BACKEND_URL.replace('backend-host', host)
        : `http://${host}:5000`;
        
    res.json({
        backendUrl: backendUrl
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
