import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from label_create import router as label_create_router
from merge_checkpoint import router as merge_checkpoint_router
from compact_receipt import router as compact_receipt_router
from audit_carrier import router as audit_carrier_router
from load_shipment import router as load_shipment_router
from build_threshold import router as build_threshold_router
from prune_carrier import router as prune_carrier_router
from publish_config import router as publish_config_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(label_create_router)
    app.include_router(merge_checkpoint_router)
    app.include_router(compact_receipt_router)
    app.include_router(audit_carrier_router)
    app.include_router(load_shipment_router)
    app.include_router(build_threshold_router)
    app.include_router(prune_carrier_router)
    app.include_router(publish_config_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
