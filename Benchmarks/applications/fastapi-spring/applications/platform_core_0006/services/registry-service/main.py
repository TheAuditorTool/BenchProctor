import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from service_register import router as service_register_router
from prune_header import router as prune_header_router
from build_batch import router as build_batch_router
from prune_config import router as prune_config_router
from validate_roster import router as validate_roster_router
from format_index import router as format_index_router
from fetch_receipt import router as fetch_receipt_router
from archive_threshold import router as archive_threshold_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(service_register_router)
app.include_router(prune_header_router)
app.include_router(build_batch_router)
app.include_router(prune_config_router)
app.include_router(validate_roster_router)
app.include_router(format_index_router)
app.include_router(fetch_receipt_router)
app.include_router(archive_threshold_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
