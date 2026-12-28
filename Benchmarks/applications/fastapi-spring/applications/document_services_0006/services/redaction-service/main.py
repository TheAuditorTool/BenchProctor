import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from redaction_apply import router as redaction_apply_router
from load_signature import router as load_signature_router
from load_index import router as load_index_router
from format_bundle import router as format_bundle_router
from publish_summary import router as publish_summary_router
from annotate_bundle import router as annotate_bundle_router
from enrich_schedule import router as enrich_schedule_router
from rotate_roster import router as rotate_roster_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(redaction_apply_router)
api.include_router(load_signature_router)
api.include_router(load_index_router)
api.include_router(format_bundle_router)
api.include_router(publish_summary_router)
api.include_router(annotate_bundle_router)
api.include_router(enrich_schedule_router)
api.include_router(rotate_roster_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
