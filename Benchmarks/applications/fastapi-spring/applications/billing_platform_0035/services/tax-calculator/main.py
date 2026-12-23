import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from tax_rate import router as tax_rate_router
from verify_checkpoint import router as verify_checkpoint_router
from publish_roster import router as publish_roster_router
from rotate_checkpoint import router as rotate_checkpoint_router
from archive_manifest import router as archive_manifest_router
from export_index import router as export_index_router
from verify_profile import router as verify_profile_router
from rotate_bundle import router as rotate_bundle_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(tax_rate_router)
api.include_router(verify_checkpoint_router)
api.include_router(publish_roster_router)
api.include_router(rotate_checkpoint_router)
api.include_router(archive_manifest_router)
api.include_router(export_index_router)
api.include_router(verify_profile_router)
api.include_router(rotate_bundle_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
