# SPDX-License-Identifier: Apache-2.0
from fastapi import FastAPI, Request
import secrets
from urllib.parse import unquote
from starlette.responses import JSONResponse
from app_runtime import db


app = FastAPI()


@app.middleware("http")
async def _apply_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.exception_handler(Exception)
async def _handle_unexpected(request: Request, exc: Exception):
    return JSONResponse(status_code=500, content={"error": "internal"})


@app.post("/BenchmarkTest00081")
async def BenchmarkTest00081(request: Request):
    referer_value = request.headers.get('referer', '')
    data = unquote(referer_value)
    token = secrets.token_hex(32)
    db.execute('INSERT INTO reset_tokens (account, token) VALUES (?, ?)', (str(data), token))
    return JSONResponse({'reset': 'sent'}, status_code=200)
