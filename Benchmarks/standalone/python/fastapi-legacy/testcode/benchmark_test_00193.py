# SPDX-License-Identifier: Apache-2.0
from fastapi import FastAPI, Request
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


@app.post("/BenchmarkTest00193")
async def BenchmarkTest00193(request: Request):
    auth_header = request.headers.get('authorization', '')
    strip_value = lambda v: v.strip()
    data = strip_value(auth_header)
    db.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True}
