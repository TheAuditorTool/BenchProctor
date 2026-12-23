import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from supplier_feed import router as supplier_feed_router
from render_reservation import router as render_reservation_router
from rotate_batch import router as rotate_batch_router
from publish_checkpoint import router as publish_checkpoint_router
from audit_allocation import router as audit_allocation_router
from rotate_summary import router as rotate_summary_router
from verify_threshold import router as verify_threshold_router
from collect_receipt import router as collect_receipt_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (supplier_feed_router, render_reservation_router, rotate_batch_router, publish_checkpoint_router, audit_allocation_router, rotate_summary_router, verify_threshold_router, collect_receipt_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
