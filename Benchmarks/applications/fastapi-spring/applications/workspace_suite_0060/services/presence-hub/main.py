import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from presence_track import router as presence_track_router
from fetch_index import router as fetch_index_router
from collect_threshold import router as collect_threshold_router
from merge_membership import router as merge_membership_router
from compact_profile import router as compact_profile_router
from merge_batch import router as merge_batch_router
from compact_policy import router as compact_policy_router
from publish_schedule import router as publish_schedule_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(presence_track_router)
api.include_router(fetch_index_router)
api.include_router(collect_threshold_router)
api.include_router(merge_membership_router)
api.include_router(compact_profile_router)
api.include_router(merge_batch_router)
api.include_router(compact_policy_router)
api.include_router(publish_schedule_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
