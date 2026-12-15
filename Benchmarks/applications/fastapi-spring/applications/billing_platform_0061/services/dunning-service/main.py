import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from dunning_notice import router as dunning_notice_router
from load_policy import router as load_policy_router
from merge_statement import router as merge_statement_router
from rotate_batch import router as rotate_batch_router
from render_batch import router as render_batch_router
from enrich_invoice import router as enrich_invoice_router
from audit_policy import router as audit_policy_router
from rotate_header import router as rotate_header_router

async def health():
    return {"status": "ok"}


def create_app() -> FastAPI:
    app = FastAPI()
    app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())
    app.add_api_route("/health", health, methods=["GET"])
    app.include_router(dunning_notice_router)
    app.include_router(load_policy_router)
    app.include_router(merge_statement_router)
    app.include_router(rotate_batch_router)
    app.include_router(render_batch_router)
    app.include_router(enrich_invoice_router)
    app.include_router(audit_policy_router)
    app.include_router(rotate_header_router)
    return app


app = create_app()


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
