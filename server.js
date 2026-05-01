import express from "express";
import creativeAssistantRouter from "./routes/creative-assistant.js";

const app = express();

app.use(express.json({ limit: "1mb" }));

app.use(creativeAssistantRouter);

// Health check
app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`VisualFram server running on port ${PORT}`);
});

export default app;