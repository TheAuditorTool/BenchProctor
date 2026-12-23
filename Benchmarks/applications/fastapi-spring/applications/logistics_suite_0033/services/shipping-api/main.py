import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from shipment_quote import router as shipment_quote_router
from render_batch import router as render_batch_router
from annotate_policy import router as annotate_policy_router
from validate_header import router as validate_header_router
from rotate_profile import router as rotate_profile_router
from export_report import router as export_report_router
from format_checkpoint import router as format_checkpoint_router
from annotate_snapshot import router as annotate_snapshot_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(shipment_quote_router)
api.include_router(render_batch_router)
api.include_router(annotate_policy_router)
api.include_router(validate_header_router)
api.include_router(rotate_profile_router)
api.include_router(export_report_router)
api.include_router(format_checkpoint_router)
api.include_router(annotate_snapshot_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
