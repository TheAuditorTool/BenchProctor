# SPDX-License-Identifier: Apache-2.0
from fastapi import FastAPI, Request
import io
import defusedxml.ElementTree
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


@app.post("/BenchmarkTest00232")
async def BenchmarkTest00232(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    strip_value = lambda v: v.strip()
    data = strip_value(xml_value)
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',)):
        element.clear()
    return {"updated": True}
