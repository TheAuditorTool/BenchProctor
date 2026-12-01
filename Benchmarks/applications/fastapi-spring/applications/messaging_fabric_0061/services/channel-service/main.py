import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from channel_provision import router as channel_provision_router
from compact_receipt import router as compact_receipt_router
from fetch_checkpoint import router as fetch_checkpoint_router
from normalize_receipt import router as normalize_receipt_router
from archive_bundle import router as archive_bundle_router
from summarize_batch import router as summarize_batch_router
from build_bundle import router as build_bundle_router
from enrich_delivery import router as enrich_delivery_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(channel_provision_router)
app.include_router(compact_receipt_router)
app.include_router(fetch_checkpoint_router)
app.include_router(normalize_receipt_router)
app.include_router(archive_bundle_router)
app.include_router(summarize_batch_router)
app.include_router(build_bundle_router)
app.include_router(enrich_delivery_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
