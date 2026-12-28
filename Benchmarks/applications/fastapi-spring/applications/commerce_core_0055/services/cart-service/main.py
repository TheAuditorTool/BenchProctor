import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from cart_update import router as cart_update_router
from merge_header import router as merge_header_router
from validate_manifest import router as validate_manifest_router
from format_digest import router as format_digest_router
from rotate_record import router as rotate_record_router
from annotate_policy import router as annotate_policy_router
from format_ledger import router as format_ledger_router
from enrich_order import router as enrich_order_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (cart_update_router, merge_header_router, validate_manifest_router, format_digest_router, rotate_record_router, annotate_policy_router, format_ledger_router, enrich_order_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
