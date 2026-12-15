import os
import uvicorn
from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware

from decision_record import router as decision_record_router
from verify_summary import router as verify_summary_router
from normalize_case import router as normalize_case_router
from merge_roster import router as merge_roster_router
from annotate_decision import router as annotate_decision_router
from fetch_config import router as fetch_config_router
from summarize_decision import router as summarize_decision_router
from audit_rule import router as audit_rule_router

app = FastAPI()
app.add_middleware(SessionMiddleware, secret_key=os.environ.get("APP_SECRET_KEY") or os.urandom(32).hex())


@app.get("/health")
async def health():
    return {"status": "ok"}


app.include_router(decision_record_router)
app.include_router(verify_summary_router)
app.include_router(normalize_case_router)
app.include_router(merge_roster_router)
app.include_router(annotate_decision_router)
app.include_router(fetch_config_router)
app.include_router(summarize_decision_router)
app.include_router(audit_rule_router)


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
