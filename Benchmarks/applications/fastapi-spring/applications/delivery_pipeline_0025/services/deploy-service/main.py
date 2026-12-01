import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from deploy_run import router as deploy_run_router
from prune_release import router as prune_release_router
from verify_receipt import router as verify_receipt_router
from build_approval import router as build_approval_router
from compact_batch import router as compact_batch_router
from build_profile import router as build_profile_router
from load_ledger import router as load_ledger_router
from fetch_ledger import router as fetch_ledger_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(deploy_run_router)
app.include_router(prune_release_router)
app.include_router(verify_receipt_router)
app.include_router(build_approval_router)
app.include_router(compact_batch_router)
app.include_router(build_profile_router)
app.include_router(load_ledger_router)
app.include_router(fetch_ledger_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
