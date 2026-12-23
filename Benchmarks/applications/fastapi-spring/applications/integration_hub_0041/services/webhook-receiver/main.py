import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from webhook_accept import router as webhook_accept_router
from format_threshold import router as format_threshold_router
from format_snapshot import router as format_snapshot_router
from render_header import router as render_header_router
from publish_record import router as publish_record_router
from fetch_webhook import router as fetch_webhook_router
from rotate_ledger import router as rotate_ledger_router
from format_header import router as format_header_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(webhook_accept_router)
app.include_router(format_threshold_router)
app.include_router(format_snapshot_router)
app.include_router(render_header_router)
app.include_router(publish_record_router)
app.include_router(fetch_webhook_router)
app.include_router(rotate_ledger_router)
app.include_router(format_header_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
