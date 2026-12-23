import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from payload_transform import router as payload_transform_router
from normalize_header import router as normalize_header_router
from render_partner import router as render_partner_router
from render_policy import router as render_policy_router
from resolve_checkpoint import router as resolve_checkpoint_router
from collect_profile import router as collect_profile_router
from resolve_profile import router as resolve_profile_router
from annotate_receipt import router as annotate_receipt_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (payload_transform_router, normalize_header_router, render_partner_router, render_policy_router, resolve_checkpoint_router, collect_profile_router, resolve_profile_router, annotate_receipt_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
