import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from flag_evaluate import router as flag_evaluate_router
from compact_flag import router as compact_flag_router
from annotate_batch import router as annotate_batch_router
from verify_policy import router as verify_policy_router
from verify_profile import router as verify_profile_router
from merge_digest import router as merge_digest_router
from rotate_bundle import router as rotate_bundle_router
from compact_tenant import router as compact_tenant_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(flag_evaluate_router)
app.include_router(compact_flag_router)
app.include_router(annotate_batch_router)
app.include_router(verify_policy_router)
app.include_router(verify_profile_router)
app.include_router(merge_digest_router)
app.include_router(rotate_bundle_router)
app.include_router(compact_tenant_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
