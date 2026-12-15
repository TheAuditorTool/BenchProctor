import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from taxonomy_tag import router as taxonomy_tag_router
from build_profile import router as build_profile_router
from rotate_taxonomy import router as rotate_taxonomy_router
from build_manifest import router as build_manifest_router
from publish_bundle import router as publish_bundle_router
from normalize_record import router as normalize_record_router
from verify_article import router as verify_article_router
from export_profile import router as export_profile_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (taxonomy_tag_router, build_profile_router, rotate_taxonomy_router, build_manifest_router, publish_bundle_router, normalize_record_router, verify_article_router, export_profile_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
