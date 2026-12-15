import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from ticket_route import router as ticket_route_router
from compact_checkpoint import router as compact_checkpoint_router
from resolve_roster import router as resolve_roster_router
from merge_macro import router as merge_macro_router
from audit_roster import router as audit_roster_router
from normalize_config import router as normalize_config_router
from archive_receipt import router as archive_receipt_router
from summarize_ledger import router as summarize_ledger_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(ticket_route_router)
    app.include_router(compact_checkpoint_router)
    app.include_router(resolve_roster_router)
    app.include_router(merge_macro_router)
    app.include_router(audit_roster_router)
    app.include_router(normalize_config_router)
    app.include_router(archive_receipt_router)
    app.include_router(summarize_ledger_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
