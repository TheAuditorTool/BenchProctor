import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from share_grant import router as share_grant_router
from enrich_checkpoint import router as enrich_checkpoint_router
from publish_membership import router as publish_membership_router
from fetch_membership import router as fetch_membership_router
from format_roster import router as format_roster_router
from prune_snapshot import router as prune_snapshot_router
from annotate_record import router as annotate_record_router
from prune_profile import router as prune_profile_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(share_grant_router)
app.include_router(enrich_checkpoint_router)
app.include_router(publish_membership_router)
app.include_router(fetch_membership_router)
app.include_router(format_roster_router)
app.include_router(prune_snapshot_router)
app.include_router(annotate_record_router)
app.include_router(prune_profile_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
