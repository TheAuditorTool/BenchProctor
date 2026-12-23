# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
from pydantic import create_model


class RegisterTile:
    def __init__(self, record):
        self._raw = record
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def update_discounts(request: Request):
    remark_part = ((await request.form()).getlist('tags') or [''])[0]
    remark_part = create_model('_RequestModel', value=(str | None, None))(value=remark_part).value
    data = RegisterTile(remark_part).value
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    count = int(data)
    records = ctypes.create_string_buffer(min(count, 65536) * 64)
    return JSONResponse({'allocated': len(records)}, status_code=200)


router.add_api_route("/discounts/update", update_discounts, methods=["POST"])
