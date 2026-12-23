import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from member_invite import router as member_invite_router
from format_document import router as format_document_router
from prune_snapshot import router as prune_snapshot_router
from validate_index import router as validate_index_router
from resolve_report import router as resolve_report_router
from reconcile_document import router as reconcile_document_router
from prune_roster import router as prune_roster_router
from archive_record import router as archive_record_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (member_invite_router, format_document_router, prune_snapshot_router, validate_index_router, resolve_report_router, reconcile_document_router, prune_roster_router, archive_record_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
