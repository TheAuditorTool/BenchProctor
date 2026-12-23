# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
from pydantic import create_model


class LogbookLine:
    def __init__(self, record):
        self._raw = record
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/carriers/archive")
async def archive_carriers(request: Request):
    subject_strip = ((await request.form()).getlist('tags') or [''])[0]
    subject_strip = create_model('_RequestModel', value=(str | None, None))(value=subject_strip).value
    data = LogbookLine(subject_strip).value
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JSONResponse({'allocated': len(records)}, status_code=200)
