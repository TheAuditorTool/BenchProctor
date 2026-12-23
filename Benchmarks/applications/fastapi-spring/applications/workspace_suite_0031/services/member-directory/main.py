import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from member_invite import router as member_invite_router
from render_document import router as render_document_router
from export_profile import router as export_profile_router
from render_index import router as render_index_router
from build_bundle import router as build_bundle_router
from prune_comment import router as prune_comment_router
from load_record import router as load_record_router
from enrich_threshold import router as enrich_threshold_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (member_invite_router, render_document_router, export_profile_router, render_index_router, build_bundle_router, prune_comment_router, load_record_router, enrich_threshold_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
