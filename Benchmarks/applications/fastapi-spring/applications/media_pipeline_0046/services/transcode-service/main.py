import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from transcode_job import router as transcode_job_router
from resolve_receipt import router as resolve_receipt_router
from publish_batch import router as publish_batch_router
from validate_caption import router as validate_caption_router
from annotate_manifest import router as annotate_manifest_router
from validate_asset import router as validate_asset_router
from compact_config import router as compact_config_router
from collect_manifest import router as collect_manifest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(transcode_job_router)
app.include_router(resolve_receipt_router)
app.include_router(publish_batch_router)
app.include_router(validate_caption_router)
app.include_router(annotate_manifest_router)
app.include_router(validate_asset_router)
app.include_router(compact_config_router)
app.include_router(collect_manifest_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
