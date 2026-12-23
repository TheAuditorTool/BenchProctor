import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from template_apply import router as template_apply_router
from archive_record import router as archive_record_router
from load_snapshot import router as load_snapshot_router
from render_report import router as render_report_router
from validate_index import router as validate_index_router
from prune_batch import router as prune_batch_router
from load_bundle import router as load_bundle_router
from archive_ledger import router as archive_ledger_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(template_apply_router)
api.include_router(archive_record_router)
api.include_router(load_snapshot_router)
api.include_router(render_report_router)
api.include_router(validate_index_router)
api.include_router(prune_batch_router)
api.include_router(load_bundle_router)
api.include_router(archive_ledger_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
