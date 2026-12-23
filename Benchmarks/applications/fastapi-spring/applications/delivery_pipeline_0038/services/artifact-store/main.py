import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from artifact_publish import router as artifact_publish_router
from normalize_receipt import router as normalize_receipt_router
from summarize_roster import router as summarize_roster_router
from rotate_artifact import router as rotate_artifact_router
from load_ledger import router as load_ledger_router
from format_approval import router as format_approval_router
from collect_header import router as collect_header_router
from validate_schedule import router as validate_schedule_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (artifact_publish_router, normalize_receipt_router, summarize_roster_router, rotate_artifact_router, load_ledger_router, format_approval_router, collect_header_router, validate_schedule_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
