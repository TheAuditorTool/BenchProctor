import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from payment_capture import router as payment_capture_router
from reconcile_digest import router as reconcile_digest_router
from normalize_receipt import router as normalize_receipt_router
from archive_profile import router as archive_profile_router
from merge_header import router as merge_header_router
from merge_bundle import router as merge_bundle_router
from format_ledger import router as format_ledger_router
from validate_digest import router as validate_digest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(payment_capture_router)
api.include_router(reconcile_digest_router)
api.include_router(normalize_receipt_router)
api.include_router(archive_profile_router)
api.include_router(merge_header_router)
api.include_router(merge_bundle_router)
api.include_router(format_ledger_router)
api.include_router(validate_digest_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
