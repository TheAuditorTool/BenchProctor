import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from checkout_session import router as checkout_session_router
from collect_profile import router as collect_profile_router
from summarize_fulfillment import router as summarize_fulfillment_router
from verify_schedule import router as verify_schedule_router
from verify_order import router as verify_order_router
from annotate_schedule import router as annotate_schedule_router
from validate_index import router as validate_index_router
from normalize_batch import router as normalize_batch_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(checkout_session_router)
app.include_router(collect_profile_router)
app.include_router(summarize_fulfillment_router)
app.include_router(verify_schedule_router)
app.include_router(verify_order_router)
app.include_router(annotate_schedule_router)
app.include_router(validate_index_router)
app.include_router(normalize_batch_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
