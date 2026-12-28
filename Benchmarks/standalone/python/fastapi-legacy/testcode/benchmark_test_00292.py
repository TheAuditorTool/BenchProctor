# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
import contextvars


roster_page: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


async def split_listings(request: Request):
    sentence = request.headers.get('x-forwarded-host', '')
    roster_page.set(sentence)
    data = roster_page.get()
    count = int(str(data))
    row_record = count * 64
    if not 0 <= row_record <= 4294967295:
        return JSONResponse({'error': 'record count too large'}, status_code=400)
    records = ctypes.create_string_buffer(row_record)
    return JSONResponse({'allocated': len(records)}, status_code=200)


router.add_api_route("/listings/split", split_listings, methods=["POST"])
