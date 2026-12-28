import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from document_edit import router as document_edit_router
from annotate_header import router as annotate_header_router
from export_roster import router as export_roster_router
from merge_policy import router as merge_policy_router
from fetch_threshold import router as fetch_threshold_router
from format_digest import router as format_digest_router
from normalize_ledger import router as normalize_ledger_router
from archive_ledger import router as archive_ledger_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(document_edit_router)
api.include_router(annotate_header_router)
api.include_router(export_roster_router)
api.include_router(merge_policy_router)
api.include_router(fetch_threshold_router)
api.include_router(format_digest_router)
api.include_router(normalize_ledger_router)
api.include_router(archive_ledger_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
