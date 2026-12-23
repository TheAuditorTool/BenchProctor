import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from attachment_store import router as attachment_store_router
from archive_digest import router as archive_digest_router
from rotate_ticket import router as rotate_ticket_router
from publish_escalation import router as publish_escalation_router
from validate_schedule import router as validate_schedule_router
from fetch_summary import router as fetch_summary_router
from collect_ledger import router as collect_ledger_router
from enrich_manifest import router as enrich_manifest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(attachment_store_router)
app.include_router(archive_digest_router)
app.include_router(rotate_ticket_router)
app.include_router(publish_escalation_router)
app.include_router(validate_schedule_router)
app.include_router(fetch_summary_router)
app.include_router(collect_ledger_router)
app.include_router(enrich_manifest_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
