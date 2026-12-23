import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from signature_request import router as signature_request_router
from format_roster import router as format_roster_router
from normalize_header import router as normalize_header_router
from validate_bundle import router as validate_bundle_router
from enrich_receipt import router as enrich_receipt_router
from merge_conversion import router as merge_conversion_router
from validate_roster import router as validate_roster_router
from merge_attachment import router as merge_attachment_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(signature_request_router)
api.include_router(format_roster_router)
api.include_router(normalize_header_router)
api.include_router(validate_bundle_router)
api.include_router(enrich_receipt_router)
api.include_router(merge_conversion_router)
api.include_router(validate_roster_router)
api.include_router(merge_attachment_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
