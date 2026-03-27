import express from "express";
import cors from "cors";
import apiRoutes from "./routes/api";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", apiRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
