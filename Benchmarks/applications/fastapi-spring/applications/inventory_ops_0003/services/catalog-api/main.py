import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from sku_lookup import router as sku_lookup_router
from rotate_window import router as rotate_window_router
from audit_header import router as audit_header_router
from build_batch import router as build_batch_router
from load_index import router as load_index_router
from publish_reservation import router as publish_reservation_router
from audit_policy import router as audit_policy_router
from fetch_checkpoint import router as fetch_checkpoint_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(sku_lookup_router)
app.include_router(rotate_window_router)
app.include_router(audit_header_router)
app.include_router(build_batch_router)
app.include_router(load_index_router)
app.include_router(publish_reservation_router)
app.include_router(audit_policy_router)
app.include_router(fetch_checkpoint_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
