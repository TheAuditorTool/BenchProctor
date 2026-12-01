import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from ticket_route import router as ticket_route_router
from summarize_schedule import router as summarize_schedule_router
from compact_bundle import router as compact_bundle_router
from resolve_schedule import router as resolve_schedule_router
from build_macro import router as build_macro_router
from verify_policy import router as verify_policy_router
from resolve_ticket import router as resolve_ticket_router
from build_roster import router as build_roster_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(ticket_route_router)
app.include_router(summarize_schedule_router)
app.include_router(compact_bundle_router)
app.include_router(resolve_schedule_router)
app.include_router(build_macro_router)
app.include_router(verify_policy_router)
app.include_router(resolve_ticket_router)
app.include_router(build_roster_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
