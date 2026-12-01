import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from retry_queue import router as retry_queue_router
from resolve_profile import router as resolve_profile_router
from archive_schedule import router as archive_schedule_router
from reconcile_connector import router as reconcile_connector_router
from build_connector import router as build_connector_router
from compact_schedule import router as compact_schedule_router
from validate_partner import router as validate_partner_router
from verify_summary import router as verify_summary_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(retry_queue_router)
app.include_router(resolve_profile_router)
app.include_router(archive_schedule_router)
app.include_router(reconcile_connector_router)
app.include_router(build_connector_router)
app.include_router(compact_schedule_router)
app.include_router(validate_partner_router)
app.include_router(verify_summary_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
