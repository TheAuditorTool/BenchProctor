import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from order_lookup import router as order_lookup_router
from load_receipt import router as load_receipt_router
from verify_bundle import router as verify_bundle_router
from format_fulfillment import router as format_fulfillment_router
from merge_cart import router as merge_cart_router
from validate_manifest import router as validate_manifest_router
from build_manifest import router as build_manifest_router
from collect_config import router as collect_config_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(order_lookup_router)
app.include_router(load_receipt_router)
app.include_router(verify_bundle_router)
app.include_router(format_fulfillment_router)
app.include_router(merge_cart_router)
app.include_router(validate_manifest_router)
app.include_router(build_manifest_router)
app.include_router(collect_config_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
