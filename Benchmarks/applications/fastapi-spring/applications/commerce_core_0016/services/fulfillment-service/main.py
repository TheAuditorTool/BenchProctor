import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from fulfillment_queue import router as fulfillment_queue_router
from normalize_record import router as normalize_record_router
from collect_cart import router as collect_cart_router
from resolve_snapshot import router as resolve_snapshot_router
from reconcile_receipt import router as reconcile_receipt_router
from archive_record import router as archive_record_router
from fetch_bundle import router as fetch_bundle_router
from verify_index import router as verify_index_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(fulfillment_queue_router)
app.include_router(normalize_record_router)
app.include_router(collect_cart_router)
app.include_router(resolve_snapshot_router)
app.include_router(reconcile_receipt_router)
app.include_router(archive_record_router)
app.include_router(fetch_bundle_router)
app.include_router(verify_index_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
