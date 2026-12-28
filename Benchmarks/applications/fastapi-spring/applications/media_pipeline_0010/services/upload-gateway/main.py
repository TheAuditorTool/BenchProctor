import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from asset_upload import router as asset_upload_router
from compact_asset import router as compact_asset_router
from annotate_asset import router as annotate_asset_router
from verify_ledger import router as verify_ledger_router
from annotate_policy import router as annotate_policy_router
from archive_profile import router as archive_profile_router
from validate_asset import router as validate_asset_router
from merge_caption import router as merge_caption_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(asset_upload_router)
    app.include_router(compact_asset_router)
    app.include_router(annotate_asset_router)
    app.include_router(verify_ledger_router)
    app.include_router(annotate_policy_router)
    app.include_router(archive_profile_router)
    app.include_router(validate_asset_router)
    app.include_router(merge_caption_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
