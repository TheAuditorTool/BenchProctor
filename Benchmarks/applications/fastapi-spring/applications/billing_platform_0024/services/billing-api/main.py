import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from invoice_intake import router as invoice_intake_router
from archive_receipt import router as archive_receipt_router
from summarize_roster import router as summarize_roster_router
from annotate_threshold import router as annotate_threshold_router
from validate_threshold import router as validate_threshold_router
from merge_config import router as merge_config_router
from collect_statement import router as collect_statement_router
from rotate_record import router as rotate_record_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(invoice_intake_router)
api.include_router(archive_receipt_router)
api.include_router(summarize_roster_router)
api.include_router(annotate_threshold_router)
api.include_router(validate_threshold_router)
api.include_router(merge_config_router)
api.include_router(collect_statement_router)
api.include_router(rotate_record_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
