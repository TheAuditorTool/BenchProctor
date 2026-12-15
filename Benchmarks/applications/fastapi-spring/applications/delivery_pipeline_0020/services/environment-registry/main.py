import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from environment_register import router as environment_register_router
from summarize_artifact import router as summarize_artifact_router
from archive_snapshot import router as archive_snapshot_router
from compact_summary import router as compact_summary_router
from resolve_checkpoint import router as resolve_checkpoint_router
from render_ledger import router as render_ledger_router
from summarize_manifest import router as summarize_manifest_router
from load_ledger import router as load_ledger_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (environment_register_router, summarize_artifact_router, archive_snapshot_router, compact_summary_router, resolve_checkpoint_router, render_ledger_router, summarize_manifest_router, load_ledger_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
