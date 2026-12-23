import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from artifact_publish import router as artifact_publish_router
from merge_roster import router as merge_roster_router
from fetch_threshold import router as fetch_threshold_router
from verify_record import router as verify_record_router
from prune_receipt import router as prune_receipt_router
from build_report import router as build_report_router
from reconcile_release import router as reconcile_release_router
from validate_summary import router as validate_summary_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(artifact_publish_router)
api.include_router(merge_roster_router)
api.include_router(fetch_threshold_router)
api.include_router(verify_record_router)
api.include_router(prune_receipt_router)
api.include_router(build_report_router)
api.include_router(reconcile_release_router)
api.include_router(validate_summary_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
