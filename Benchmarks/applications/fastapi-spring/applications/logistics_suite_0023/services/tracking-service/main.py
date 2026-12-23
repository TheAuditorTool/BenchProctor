import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from tracking_poll import router as tracking_poll_router
from normalize_ledger import router as normalize_ledger_router
from resolve_manifest import router as resolve_manifest_router
from render_threshold import router as render_threshold_router
from prune_bundle import router as prune_bundle_router
from archive_summary import router as archive_summary_router
from resolve_ledger import router as resolve_ledger_router
from archive_policy import router as archive_policy_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(tracking_poll_router)
app.include_router(normalize_ledger_router)
app.include_router(resolve_manifest_router)
app.include_router(render_threshold_router)
app.include_router(prune_bundle_router)
app.include_router(archive_summary_router)
app.include_router(resolve_ledger_router)
app.include_router(archive_policy_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
