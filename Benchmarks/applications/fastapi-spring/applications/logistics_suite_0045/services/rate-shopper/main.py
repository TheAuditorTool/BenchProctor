import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from rate_shop import router as rate_shop_router
from publish_summary import router as publish_summary_router
from rotate_bundle import router as rotate_bundle_router
from load_shipment import router as load_shipment_router
from collect_digest import router as collect_digest_router
from load_manifest import router as load_manifest_router
from publish_shipment import router as publish_shipment_router
from validate_bundle import router as validate_bundle_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(rate_shop_router)
app.include_router(publish_summary_router)
app.include_router(rotate_bundle_router)
app.include_router(load_shipment_router)
app.include_router(collect_digest_router)
app.include_router(load_manifest_router)
app.include_router(publish_shipment_router)
app.include_router(validate_bundle_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
