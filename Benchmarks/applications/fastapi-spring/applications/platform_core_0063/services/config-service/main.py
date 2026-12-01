import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from config_rollout import router as config_rollout_router
from resolve_summary import router as resolve_summary_router
from fetch_secret import router as fetch_secret_router
from export_schedule import router as export_schedule_router
from rotate_schedule import router as rotate_schedule_router
from fetch_receipt import router as fetch_receipt_router
from audit_checkpoint import router as audit_checkpoint_router
from load_batch import router as load_batch_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(config_rollout_router)
app.include_router(resolve_summary_router)
app.include_router(fetch_secret_router)
app.include_router(export_schedule_router)
app.include_router(rotate_schedule_router)
app.include_router(fetch_receipt_router)
app.include_router(audit_checkpoint_router)
app.include_router(load_batch_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
