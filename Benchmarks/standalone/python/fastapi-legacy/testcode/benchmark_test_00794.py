# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import ctypes
from pydantic import create_model
import contextvars


variant_tile: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


async def list_claims(request: Request):
    item = (await request.body()).decode('utf-8')
    item = create_model('_RequestModel', value=(str | None, None))(value=item).value
    variant_tile.set(item)
    data = variant_tile.get()
    requested = int(str(data))
    content_tile = ctypes.c_int32(requested + 1).value
    return JSONResponse({'wrapped': content_tile}, status_code=200)


router.add_api_route("/claims/list", list_claims, methods=["POST"])
