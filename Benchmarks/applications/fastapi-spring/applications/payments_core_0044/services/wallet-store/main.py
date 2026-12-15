import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from wallet_credit import router as wallet_credit_router
from publish_digest import router as publish_digest_router
from audit_dispute import router as audit_dispute_router
from render_schedule import router as render_schedule_router
from publish_mandate import router as publish_mandate_router
from normalize_batch import router as normalize_batch_router
from build_index import router as build_index_router
from compact_index import router as compact_index_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(wallet_credit_router)
app.include_router(publish_digest_router)
app.include_router(audit_dispute_router)
app.include_router(render_schedule_router)
app.include_router(publish_mandate_router)
app.include_router(normalize_batch_router)
app.include_router(build_index_router)
app.include_router(compact_index_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
