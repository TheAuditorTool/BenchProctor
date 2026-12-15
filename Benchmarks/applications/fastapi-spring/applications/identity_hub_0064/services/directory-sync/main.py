import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from directory_sync import router as directory_sync_router
from archive_schedule import router as archive_schedule_router
from load_digest import router as load_digest_router
from format_device import router as format_device_router
from collect_window import router as collect_window_router
from verify_token import router as verify_token_router
from format_checkpoint import router as format_checkpoint_router
from format_ledger import router as format_ledger_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(directory_sync_router)
app.include_router(archive_schedule_router)
app.include_router(load_digest_router)
app.include_router(format_device_router)
app.include_router(collect_window_router)
app.include_router(verify_token_router)
app.include_router(format_checkpoint_router)
app.include_router(format_ledger_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
