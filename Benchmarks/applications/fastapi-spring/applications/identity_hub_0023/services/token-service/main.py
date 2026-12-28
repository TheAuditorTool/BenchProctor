import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from token_mint import router as token_mint_router
from annotate_policy import router as annotate_policy_router
from resolve_summary import router as resolve_summary_router
from enrich_checkpoint import router as enrich_checkpoint_router
from audit_digest import router as audit_digest_router
from load_digest import router as load_digest_router
from build_summary import router as build_summary_router
from export_checkpoint import router as export_checkpoint_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(token_mint_router)
api.include_router(annotate_policy_router)
api.include_router(resolve_summary_router)
api.include_router(enrich_checkpoint_router)
api.include_router(audit_digest_router)
api.include_router(load_digest_router)
api.include_router(build_summary_router)
api.include_router(export_checkpoint_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
