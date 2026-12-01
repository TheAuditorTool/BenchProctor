import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from member_invite import router as member_invite_router
from rotate_window import router as rotate_window_router
from reconcile_roster import router as reconcile_roster_router
from reconcile_profile import router as reconcile_profile_router
from audit_workspace import router as audit_workspace_router
from export_digest import router as export_digest_router
from rotate_membership import router as rotate_membership_router
from build_checkpoint import router as build_checkpoint_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(member_invite_router)
app.include_router(rotate_window_router)
app.include_router(reconcile_roster_router)
app.include_router(reconcile_profile_router)
app.include_router(audit_workspace_router)
app.include_router(export_digest_router)
app.include_router(rotate_membership_router)
app.include_router(build_checkpoint_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
