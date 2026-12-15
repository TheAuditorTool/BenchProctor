import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from dispute_open import router as dispute_open_router
from verify_window import router as verify_window_router
from verify_index import router as verify_index_router
from build_digest import router as build_digest_router
from annotate_mandate import router as annotate_mandate_router
from export_config import router as export_config_router
from resolve_payout import router as resolve_payout_router
from verify_receipt import router as verify_receipt_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(dispute_open_router)
api.include_router(verify_window_router)
api.include_router(verify_index_router)
api.include_router(build_digest_router)
api.include_router(annotate_mandate_router)
api.include_router(export_config_router)
api.include_router(resolve_payout_router)
api.include_router(verify_receipt_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
