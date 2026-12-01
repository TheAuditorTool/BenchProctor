import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from return_request import router as return_request_router
from collect_report import router as collect_report_router
from summarize_manifest import router as summarize_manifest_router
from verify_window import router as verify_window_router
from resolve_receipt import router as resolve_receipt_router
from format_threshold import router as format_threshold_router
from enrich_ledger import router as enrich_ledger_router
from export_window import router as export_window_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(return_request_router)
app.include_router(collect_report_router)
app.include_router(summarize_manifest_router)
app.include_router(verify_window_router)
app.include_router(resolve_receipt_router)
app.include_router(format_threshold_router)
app.include_router(enrich_ledger_router)
app.include_router(export_window_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
