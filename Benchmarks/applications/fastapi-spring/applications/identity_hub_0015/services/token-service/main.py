import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from token_mint import router as token_mint_router
from summarize_receipt import router as summarize_receipt_router
from archive_window import router as archive_window_router
from validate_receipt import router as validate_receipt_router
from verify_ledger import router as verify_ledger_router
from export_checkpoint import router as export_checkpoint_router
from normalize_roster import router as normalize_roster_router
from normalize_manifest import router as normalize_manifest_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(token_mint_router)
    app.include_router(summarize_receipt_router)
    app.include_router(archive_window_router)
    app.include_router(validate_receipt_router)
    app.include_router(verify_ledger_router)
    app.include_router(export_checkpoint_router)
    app.include_router(normalize_roster_router)
    app.include_router(normalize_manifest_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
