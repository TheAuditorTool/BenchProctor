import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from bounce_record import router as bounce_record_router
from resolve_roster import router as resolve_roster_router
from export_receipt import router as export_receipt_router
from collect_profile import router as collect_profile_router
from merge_channel import router as merge_channel_router
from reconcile_window import router as reconcile_window_router
from validate_window import router as validate_window_router
from compact_receipt import router as compact_receipt_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(bounce_record_router)
app.include_router(resolve_roster_router)
app.include_router(export_receipt_router)
app.include_router(collect_profile_router)
app.include_router(merge_channel_router)
app.include_router(reconcile_window_router)
app.include_router(validate_window_router)
app.include_router(compact_receipt_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
