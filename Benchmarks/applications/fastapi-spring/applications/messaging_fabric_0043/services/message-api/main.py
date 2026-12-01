import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from message_publish import router as message_publish_router
from verify_snapshot import router as verify_snapshot_router
from summarize_policy import router as summarize_policy_router
from rotate_threshold import router as rotate_threshold_router
from publish_ledger import router as publish_ledger_router
from summarize_ledger import router as summarize_ledger_router
from merge_receipt import router as merge_receipt_router
from fetch_delivery import router as fetch_delivery_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(message_publish_router)
app.include_router(verify_snapshot_router)
app.include_router(summarize_policy_router)
app.include_router(rotate_threshold_router)
app.include_router(publish_ledger_router)
app.include_router(summarize_ledger_router)
app.include_router(merge_receipt_router)
app.include_router(fetch_delivery_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
