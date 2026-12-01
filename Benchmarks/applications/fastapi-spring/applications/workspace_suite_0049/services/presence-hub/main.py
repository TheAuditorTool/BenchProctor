import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from presence_track import router as presence_track_router
from compact_ledger import router as compact_ledger_router
from publish_membership import router as publish_membership_router
from archive_workspace import router as archive_workspace_router
from normalize_comment import router as normalize_comment_router
from annotate_index import router as annotate_index_router
from normalize_window import router as normalize_window_router
from enrich_manifest import router as enrich_manifest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(presence_track_router)
app.include_router(compact_ledger_router)
app.include_router(publish_membership_router)
app.include_router(archive_workspace_router)
app.include_router(normalize_comment_router)
app.include_router(annotate_index_router)
app.include_router(normalize_window_router)
app.include_router(enrich_manifest_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
