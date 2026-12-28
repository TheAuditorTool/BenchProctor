import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from preview_render import router as preview_render_router
from publish_batch import router as publish_batch_router
from verify_receipt import router as verify_receipt_router
from rotate_checkpoint import router as rotate_checkpoint_router
from archive_config import router as archive_config_router
from publish_config import router as publish_config_router
from validate_digest import router as validate_digest_router
from annotate_ledger import router as annotate_ledger_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(preview_render_router)
api.include_router(publish_batch_router)
api.include_router(verify_receipt_router)
api.include_router(rotate_checkpoint_router)
api.include_router(archive_config_router)
api.include_router(publish_config_router)
api.include_router(validate_digest_router)
api.include_router(annotate_ledger_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
