import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from approval_request import router as approval_request_router
from merge_schedule import router as merge_schedule_router
from fetch_receipt import router as fetch_receipt_router
from fetch_report import router as fetch_report_router
from enrich_header import router as enrich_header_router
from normalize_header import router as normalize_header_router
from compact_canary import router as compact_canary_router
from archive_manifest import router as archive_manifest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (approval_request_router, merge_schedule_router, fetch_receipt_router, fetch_report_router, enrich_header_router, normalize_header_router, compact_canary_router, archive_manifest_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
