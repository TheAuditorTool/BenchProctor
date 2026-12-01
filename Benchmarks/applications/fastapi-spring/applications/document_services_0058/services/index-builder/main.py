import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from search_index import router as search_index_router
from resolve_config import router as resolve_config_router
from merge_index import router as merge_index_router
from normalize_profile import router as normalize_profile_router
from render_conversion import router as render_conversion_router
from prune_index import router as prune_index_router
from prune_snapshot import router as prune_snapshot_router
from verify_threshold import router as verify_threshold_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(search_index_router)
app.include_router(resolve_config_router)
app.include_router(merge_index_router)
app.include_router(normalize_profile_router)
app.include_router(render_conversion_router)
app.include_router(prune_index_router)
app.include_router(prune_snapshot_router)
app.include_router(verify_threshold_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
