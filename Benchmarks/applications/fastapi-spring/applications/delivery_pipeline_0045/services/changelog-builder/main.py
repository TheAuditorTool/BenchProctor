import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from changelog_build import router as changelog_build_router
from summarize_digest import router as summarize_digest_router
from compact_schedule import router as compact_schedule_router
from fetch_digest import router as fetch_digest_router
from format_profile import router as format_profile_router
from load_checkpoint import router as load_checkpoint_router
from compact_manifest import router as compact_manifest_router
from normalize_index import router as normalize_index_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (changelog_build_router, summarize_digest_router, compact_schedule_router, fetch_digest_router, format_profile_router, load_checkpoint_router, compact_manifest_router, normalize_index_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
