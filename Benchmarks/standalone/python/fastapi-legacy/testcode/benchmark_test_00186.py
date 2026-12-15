# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
import numpy as np
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/rosters/hold")
async def hold_rosters(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    data = RequestPayload(upload_text).value
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            size = np.uint32(count) * np.uint32(64)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'record count too large'}, status_code=400)
    records = ctypes.create_string_buffer(int(size))
    return JSONResponse({'allocated': len(records)}, status_code=200)
