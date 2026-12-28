import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from approval_request import router as approval_request_router
from render_header import router as render_header_router
from normalize_ledger import router as normalize_ledger_router
from collect_canary import router as collect_canary_router
from build_report import router as build_report_router
from format_release import router as format_release_router
from export_approval import router as export_approval_router
from enrich_receipt import router as enrich_receipt_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(approval_request_router)
api.include_router(render_header_router)
api.include_router(normalize_ledger_router)
api.include_router(collect_canary_router)
api.include_router(build_report_router)
api.include_router(format_release_router)
api.include_router(export_approval_router)
api.include_router(enrich_receipt_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
