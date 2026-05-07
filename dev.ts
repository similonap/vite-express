import { app } from "./index";
import { createServer } from "vite";

(async () => {
    const vite = await createServer({
        server: { middlewareMode: true },
        appType: "custom",
    });

    app.use(vite.middlewares);
})();
