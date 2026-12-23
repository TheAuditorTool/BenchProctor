import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from screening_run import router as screening_run_router
from fetch_header import router as fetch_header_router
from load_threshold import router as load_threshold_router
from rotate_decision import router as rotate_decision_router
from rotate_roster import router as rotate_roster_router
from validate_screening import router as validate_screening_router
from build_screening import router as build_screening_router
from compact_roster import router as compact_roster_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(screening_run_router)
app.include_router(fetch_header_router)
app.include_router(load_threshold_router)
app.include_router(rotate_decision_router)
app.include_router(rotate_roster_router)
app.include_router(validate_screening_router)
app.include_router(build_screening_router)
app.include_router(compact_roster_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
