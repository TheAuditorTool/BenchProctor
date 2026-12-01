import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from queue_bridge import router as queue_bridge_router
from fetch_digest import router as fetch_digest_router
from compact_report import router as compact_report_router
from audit_header import router as audit_header_router
from fetch_report import router as fetch_report_router
from annotate_bundle import router as annotate_bundle_router
from archive_partner import router as archive_partner_router
from format_roster import router as format_roster_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(queue_bridge_router)
app.include_router(fetch_digest_router)
app.include_router(compact_report_router)
app.include_router(audit_header_router)
app.include_router(fetch_report_router)
app.include_router(annotate_bundle_router)
app.include_router(archive_partner_router)
app.include_router(format_roster_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
