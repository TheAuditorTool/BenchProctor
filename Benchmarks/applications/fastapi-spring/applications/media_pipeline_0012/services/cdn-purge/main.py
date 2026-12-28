import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from cdn_purge import router as cdn_purge_router
from enrich_profile import router as enrich_profile_router
from audit_bundle import router as audit_bundle_router
from resolve_digest import router as resolve_digest_router
from fetch_header import router as fetch_header_router
from fetch_caption import router as fetch_caption_router
from publish_asset import router as publish_asset_router
from compact_roster import router as compact_roster_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(cdn_purge_router)
api.include_router(enrich_profile_router)
api.include_router(audit_bundle_router)
api.include_router(resolve_digest_router)
api.include_router(fetch_header_router)
api.include_router(fetch_caption_router)
api.include_router(publish_asset_router)
api.include_router(compact_roster_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
