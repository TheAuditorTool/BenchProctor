import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from manifest_build import router as manifest_build_router
from resolve_roster import router as resolve_roster_router
from annotate_digest import router as annotate_digest_router
from compact_report import router as compact_report_router
from verify_bundle import router as verify_bundle_router
from archive_window import router as archive_window_router
from normalize_shipment import router as normalize_shipment_router
from format_index import router as format_index_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(manifest_build_router)
api.include_router(resolve_roster_router)
api.include_router(annotate_digest_router)
api.include_router(compact_report_router)
api.include_router(verify_bundle_router)
api.include_router(archive_window_router)
api.include_router(normalize_shipment_router)
api.include_router(format_index_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
