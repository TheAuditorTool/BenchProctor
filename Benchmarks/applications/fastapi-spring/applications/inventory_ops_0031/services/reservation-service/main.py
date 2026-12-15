import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from reservation_hold import router as reservation_hold_router
from normalize_window import router as normalize_window_router
from validate_summary import router as validate_summary_router
from audit_digest import router as audit_digest_router
from enrich_threshold import router as enrich_threshold_router
from rotate_stock import router as rotate_stock_router
from archive_supplier import router as archive_supplier_router
from annotate_threshold import router as annotate_threshold_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(reservation_hold_router)
api.include_router(normalize_window_router)
api.include_router(validate_summary_router)
api.include_router(audit_digest_router)
api.include_router(enrich_threshold_router)
api.include_router(rotate_stock_router)
api.include_router(archive_supplier_router)
api.include_router(annotate_threshold_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
