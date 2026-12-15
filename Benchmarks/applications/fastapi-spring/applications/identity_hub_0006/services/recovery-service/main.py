import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from recovery_start import router as recovery_start_router
from render_consent import router as render_consent_router
from merge_config import router as merge_config_router
from format_window import router as format_window_router
from render_header import router as render_header_router
from audit_profile import router as audit_profile_router
from publish_receipt import router as publish_receipt_router
from prune_policy import router as prune_policy_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(recovery_start_router)
app.include_router(render_consent_router)
app.include_router(merge_config_router)
app.include_router(format_window_router)
app.include_router(render_header_router)
app.include_router(audit_profile_router)
app.include_router(publish_receipt_router)
app.include_router(prune_policy_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
