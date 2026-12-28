import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from survey_send import router as survey_send_router
from prune_macro import router as prune_macro_router
from reconcile_profile import router as reconcile_profile_router
from prune_record import router as prune_record_router
from audit_macro import router as audit_macro_router
from verify_ticket import router as verify_ticket_router
from reconcile_record import router as reconcile_record_router
from build_macro import router as build_macro_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


for router in (survey_send_router, prune_macro_router, reconcile_profile_router, prune_record_router, audit_macro_router, verify_ticket_router, reconcile_record_router, build_macro_router,):
    app.include_router(router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
