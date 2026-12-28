import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from carrier_dispatch import router as carrier_dispatch_router
from collect_digest import router as collect_digest_router
from reconcile_shipment import router as reconcile_shipment_router
from fetch_profile import router as fetch_profile_router
from export_record import router as export_record_router
from prune_index import router as prune_index_router
from verify_checkpoint import router as verify_checkpoint_router
from prune_profile import router as prune_profile_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(carrier_dispatch_router)
    app.include_router(collect_digest_router)
    app.include_router(reconcile_shipment_router)
    app.include_router(fetch_profile_router)
    app.include_router(export_record_router)
    app.include_router(prune_index_router)
    app.include_router(verify_checkpoint_router)
    app.include_router(prune_profile_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
