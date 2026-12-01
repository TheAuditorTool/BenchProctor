import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from order_submit import router as order_submit_router
from audit_digest import router as audit_digest_router
from audit_order import router as audit_order_router
from normalize_order import router as normalize_order_router
from build_summary import router as build_summary_router
from render_order import router as render_order_router
from prune_cart import router as prune_cart_router
from format_bundle import router as format_bundle_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(order_submit_router)
app.include_router(audit_digest_router)
app.include_router(audit_order_router)
app.include_router(normalize_order_router)
app.include_router(build_summary_router)
app.include_router(render_order_router)
app.include_router(prune_cart_router)
app.include_router(format_bundle_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
