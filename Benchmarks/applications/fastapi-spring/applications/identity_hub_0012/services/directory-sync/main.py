import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from directory_sync import router as directory_sync_router
from render_token import router as render_token_router
from validate_roster import router as validate_roster_router
from publish_device import router as publish_device_router
from publish_record import router as publish_record_router
from collect_schedule import router as collect_schedule_router
from annotate_roster import router as annotate_roster_router
from audit_roster import router as audit_roster_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(directory_sync_router)
app.include_router(render_token_router)
app.include_router(validate_roster_router)
app.include_router(publish_device_router)
app.include_router(publish_record_router)
app.include_router(collect_schedule_router)
app.include_router(annotate_roster_router)
app.include_router(audit_roster_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
