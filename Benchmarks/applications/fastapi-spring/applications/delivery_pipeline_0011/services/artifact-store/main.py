import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from artifact_publish import router as artifact_publish_router
from reconcile_summary import router as reconcile_summary_router
from summarize_window import router as summarize_window_router
from export_roster import router as export_roster_router
from verify_digest import router as verify_digest_router
from render_digest import router as render_digest_router
from summarize_release import router as summarize_release_router
from summarize_approval import router as summarize_approval_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(artifact_publish_router)
app.include_router(reconcile_summary_router)
app.include_router(summarize_window_router)
app.include_router(export_roster_router)
app.include_router(verify_digest_router)
app.include_router(render_digest_router)
app.include_router(summarize_release_router)
app.include_router(summarize_approval_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
