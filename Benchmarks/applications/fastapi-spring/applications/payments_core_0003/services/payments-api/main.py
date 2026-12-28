import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from payment_authorize import router as payment_authorize_router
from compact_dispute import router as compact_dispute_router
from publish_receipt import router as publish_receipt_router
from export_receipt import router as export_receipt_router
from rotate_index import router as rotate_index_router
from reconcile_roster import router as reconcile_roster_router
from verify_config import router as verify_config_router
from archive_threshold import router as archive_threshold_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(payment_authorize_router)
app.include_router(compact_dispute_router)
app.include_router(publish_receipt_router)
app.include_router(export_receipt_router)
app.include_router(rotate_index_router)
app.include_router(reconcile_roster_router)
app.include_router(verify_config_router)
app.include_router(archive_threshold_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
