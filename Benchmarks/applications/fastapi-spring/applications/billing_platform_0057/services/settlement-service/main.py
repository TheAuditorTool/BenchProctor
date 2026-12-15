import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from settlement_batch import router as settlement_batch_router
from format_window import router as format_window_router
from prune_window import router as prune_window_router
from fetch_bundle import router as fetch_bundle_router
from export_charge import router as export_charge_router
from archive_digest import router as archive_digest_router
from summarize_checkpoint import router as summarize_checkpoint_router
from prune_manifest import router as prune_manifest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(settlement_batch_router)
app.include_router(format_window_router)
app.include_router(prune_window_router)
app.include_router(fetch_bundle_router)
app.include_router(export_charge_router)
app.include_router(archive_digest_router)
app.include_router(summarize_checkpoint_router)
app.include_router(prune_manifest_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
