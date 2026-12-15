import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from member_invite import router as member_invite_router
from compact_digest import router as compact_digest_router
from validate_workspace import router as validate_workspace_router
from summarize_membership import router as summarize_membership_router
from resolve_batch import router as resolve_batch_router
from publish_checkpoint import router as publish_checkpoint_router
from export_membership import router as export_membership_router
from build_digest import router as build_digest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(member_invite_router)
api.include_router(compact_digest_router)
api.include_router(validate_workspace_router)
api.include_router(summarize_membership_router)
api.include_router(resolve_batch_router)
api.include_router(publish_checkpoint_router)
api.include_router(export_membership_router)
api.include_router(build_digest_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
