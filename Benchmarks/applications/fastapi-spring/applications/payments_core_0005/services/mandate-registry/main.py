import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from mandate_register import router as mandate_register_router
from rotate_bundle import router as rotate_bundle_router
from fetch_schedule import router as fetch_schedule_router
from normalize_roster import router as normalize_roster_router
from validate_summary import router as validate_summary_router
from normalize_wallet import router as normalize_wallet_router
from prune_ledger import router as prune_ledger_router
from merge_window import router as merge_window_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(mandate_register_router)
    app.include_router(rotate_bundle_router)
    app.include_router(fetch_schedule_router)
    app.include_router(normalize_roster_router)
    app.include_router(validate_summary_router)
    app.include_router(normalize_wallet_router)
    app.include_router(prune_ledger_router)
    app.include_router(merge_window_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
