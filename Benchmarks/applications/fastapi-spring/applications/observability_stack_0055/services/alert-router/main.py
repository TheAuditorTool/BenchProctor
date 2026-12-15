import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from alert_route import router as alert_route_router
from render_digest import router as render_digest_router
from publish_roster import router as publish_roster_router
from audit_config import router as audit_config_router
from enrich_sample import router as enrich_sample_router
from publish_metric import router as publish_metric_router
from merge_roster import router as merge_roster_router
from archive_digest import router as archive_digest_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(alert_route_router)
app.include_router(render_digest_router)
app.include_router(publish_roster_router)
app.include_router(audit_config_router)
app.include_router(enrich_sample_router)
app.include_router(publish_metric_router)
app.include_router(merge_roster_router)
app.include_router(archive_digest_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
