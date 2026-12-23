import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from wallet_credit import router as wallet_credit_router
from normalize_bundle import router as normalize_bundle_router
from resolve_bundle import router as resolve_bundle_router
from resolve_digest import router as resolve_digest_router
from compact_schedule import router as compact_schedule_router
from format_payout import router as format_payout_router
from verify_schedule import router as verify_schedule_router
from verify_wallet import router as verify_wallet_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(wallet_credit_router)
    app.include_router(normalize_bundle_router)
    app.include_router(resolve_bundle_router)
    app.include_router(resolve_digest_router)
    app.include_router(compact_schedule_router)
    app.include_router(format_payout_router)
    app.include_router(verify_schedule_router)
    app.include_router(verify_wallet_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
