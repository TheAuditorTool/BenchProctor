import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from caption_extract import router as caption_extract_router
from fetch_asset import router as fetch_asset_router
from resolve_checkpoint import router as resolve_checkpoint_router
from publish_schedule import router as publish_schedule_router
from load_report import router as load_report_router
from annotate_batch import router as annotate_batch_router
from audit_ledger import router as audit_ledger_router
from compact_profile import router as compact_profile_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(caption_extract_router)
app.include_router(fetch_asset_router)
app.include_router(resolve_checkpoint_router)
app.include_router(publish_schedule_router)
app.include_router(load_report_router)
app.include_router(annotate_batch_router)
app.include_router(audit_ledger_router)
app.include_router(compact_profile_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
