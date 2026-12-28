import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from capture_settle import router as capture_settle_router
from enrich_dispute import router as enrich_dispute_router
from validate_header import router as validate_header_router
from normalize_profile import router as normalize_profile_router
from audit_checkpoint import router as audit_checkpoint_router
from reconcile_record import router as reconcile_record_router
from rotate_roster import router as rotate_roster_router
from compact_schedule import router as compact_schedule_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(capture_settle_router)
    app.include_router(enrich_dispute_router)
    app.include_router(validate_header_router)
    app.include_router(normalize_profile_router)
    app.include_router(audit_checkpoint_router)
    app.include_router(reconcile_record_router)
    app.include_router(rotate_roster_router)
    app.include_router(compact_schedule_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
