import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from capture_settle import router as capture_settle_router
from fetch_profile import router as fetch_profile_router
from normalize_summary import router as normalize_summary_router
from publish_roster import router as publish_roster_router
from annotate_header import router as annotate_header_router
from enrich_mandate import router as enrich_mandate_router
from resolve_profile import router as resolve_profile_router
from export_digest import router as export_digest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(capture_settle_router)
api.include_router(fetch_profile_router)
api.include_router(normalize_summary_router)
api.include_router(publish_roster_router)
api.include_router(annotate_header_router)
api.include_router(enrich_mandate_router)
api.include_router(resolve_profile_router)
api.include_router(export_digest_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
