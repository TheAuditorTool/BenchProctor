import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from environment_register import router as environment_register_router
from collect_threshold import router as collect_threshold_router
from load_artifact import router as load_artifact_router
from annotate_canary import router as annotate_canary_router
from audit_checkpoint import router as audit_checkpoint_router
from audit_schedule import router as audit_schedule_router
from publish_receipt import router as publish_receipt_router
from fetch_record import router as fetch_record_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(environment_register_router)
app.include_router(collect_threshold_router)
app.include_router(load_artifact_router)
app.include_router(annotate_canary_router)
app.include_router(audit_checkpoint_router)
app.include_router(audit_schedule_router)
app.include_router(publish_receipt_router)
app.include_router(fetch_record_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
