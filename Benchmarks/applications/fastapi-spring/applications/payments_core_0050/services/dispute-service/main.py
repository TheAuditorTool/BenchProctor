import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from dispute_open import router as dispute_open_router
from rotate_header import router as rotate_header_router
from format_profile import router as format_profile_router
from load_manifest import router as load_manifest_router
from enrich_wallet import router as enrich_wallet_router
from enrich_threshold import router as enrich_threshold_router
from resolve_receipt import router as resolve_receipt_router
from rotate_threshold import router as rotate_threshold_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (dispute_open_router, rotate_header_router, format_profile_router, load_manifest_router, enrich_wallet_router, enrich_threshold_router, resolve_receipt_router, rotate_threshold_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
