import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from manifest_build import router as manifest_build_router
from collect_snapshot import router as collect_snapshot_router
from normalize_snapshot import router as normalize_snapshot_router
from export_label import router as export_label_router
from normalize_window import router as normalize_window_router
from enrich_checkpoint import router as enrich_checkpoint_router
from render_config import router as render_config_router
from annotate_policy import router as annotate_policy_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(manifest_build_router)
api.include_router(collect_snapshot_router)
api.include_router(normalize_snapshot_router)
api.include_router(export_label_router)
api.include_router(normalize_window_router)
api.include_router(enrich_checkpoint_router)
api.include_router(render_config_router)
api.include_router(annotate_policy_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
