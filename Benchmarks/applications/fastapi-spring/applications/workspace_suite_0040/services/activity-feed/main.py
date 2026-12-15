import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from activity_stream import router as activity_stream_router
from merge_snapshot import router as merge_snapshot_router
from format_schedule import router as format_schedule_router
from build_config import router as build_config_router
from annotate_record import router as annotate_record_router
from export_profile import router as export_profile_router
from verify_receipt import router as verify_receipt_router
from annotate_batch import router as annotate_batch_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(activity_stream_router)
app.include_router(merge_snapshot_router)
app.include_router(format_schedule_router)
app.include_router(build_config_router)
app.include_router(annotate_record_router)
app.include_router(export_profile_router)
app.include_router(verify_receipt_router)
app.include_router(annotate_batch_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
