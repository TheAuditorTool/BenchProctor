import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from bounce_record import router as bounce_record_router
from compact_checkpoint import router as compact_checkpoint_router
from publish_delivery import router as publish_delivery_router
from merge_message import router as merge_message_router
from merge_record import router as merge_record_router
from reconcile_delivery import router as reconcile_delivery_router
from rotate_ledger import router as rotate_ledger_router
from publish_batch import router as publish_batch_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(bounce_record_router)
app.include_router(compact_checkpoint_router)
app.include_router(publish_delivery_router)
app.include_router(merge_message_router)
app.include_router(merge_record_router)
app.include_router(reconcile_delivery_router)
app.include_router(rotate_ledger_router)
app.include_router(publish_batch_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
