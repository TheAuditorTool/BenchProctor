import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from dunning_notice import router as dunning_notice_router
from publish_dunning import router as publish_dunning_router
from export_ledger import router as export_ledger_router
from merge_batch import router as merge_batch_router
from enrich_header import router as enrich_header_router
from format_record import router as format_record_router
from audit_record import router as audit_record_router
from summarize_record import router as summarize_record_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(dunning_notice_router)
api.include_router(publish_dunning_router)
api.include_router(export_ledger_router)
api.include_router(merge_batch_router)
api.include_router(enrich_header_router)
api.include_router(format_record_router)
api.include_router(audit_record_router)
api.include_router(summarize_record_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
