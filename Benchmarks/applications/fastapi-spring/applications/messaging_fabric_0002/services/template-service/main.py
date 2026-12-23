import os
import uvicorn
from fastapi import APIRouter, FastAPI
from starlette.middleware.sessions import SessionMiddleware

from template_compose import router as template_compose_router
from compact_checkpoint import router as compact_checkpoint_router
from normalize_policy import router as normalize_policy_router
from resolve_config import router as resolve_config_router
from prune_digest import router as prune_digest_router
from reconcile_manifest import router as reconcile_manifest_router
from publish_subscription import router as publish_subscription_router
from load_config import router as load_config_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


api = APIRouter()
api.include_router(template_compose_router)
api.include_router(compact_checkpoint_router)
api.include_router(normalize_policy_router)
api.include_router(resolve_config_router)
api.include_router(prune_digest_router)
api.include_router(reconcile_manifest_router)
api.include_router(publish_subscription_router)
api.include_router(load_config_router)
app.include_router(api)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
