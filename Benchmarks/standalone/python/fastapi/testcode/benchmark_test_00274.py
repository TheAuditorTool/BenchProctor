# SPDX-License-Identifier: Apache-2.0
from fastapi import FastAPI, Request
from fastapi import Form
from app_runtime import db
from fastapi.responses import JSONResponse


app = FastAPI()


@app.middleware("http")
async def _apply_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.exception_handler(Exception)
async def _handle_unexpected(request: Request, exc: Exception):
    return JSONResponse(status_code=500, content={"error": "internal"})


@app.post("/BenchmarkTest00274")
async def BenchmarkTest00274(request: Request, field: str = Form('')):
    field_value = field
    parts = str(field_value).split(',')
    data = ' '.join(parts)
    db.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True}
