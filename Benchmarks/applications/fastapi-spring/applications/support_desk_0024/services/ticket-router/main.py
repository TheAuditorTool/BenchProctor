import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from ticket_route import router as ticket_route_router
from rotate_ticket import router as rotate_ticket_router
from publish_digest import router as publish_digest_router
from normalize_escalation import router as normalize_escalation_router
from archive_escalation import router as archive_escalation_router
from render_escalation import router as render_escalation_router
from load_window import router as load_window_router
from build_window import router as build_window_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(ticket_route_router)
app.include_router(rotate_ticket_router)
app.include_router(publish_digest_router)
app.include_router(normalize_escalation_router)
app.include_router(archive_escalation_router)
app.include_router(render_escalation_router)
app.include_router(load_window_router)
app.include_router(build_window_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
