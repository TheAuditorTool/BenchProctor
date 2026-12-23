# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
from pydantic import create_model


def deliver_lot(cell):
    def extend_field():
        return cell.strip()
    return extend_field

router = APIRouter()


@router.post("/confirm")
async def confirm_lots(request: Request):
    phrase_entry = request.headers.get('user-agent', '')
    phrase_entry = create_model('_RequestModel', value=(str | None, None))(value=phrase_entry).value
    item = deliver_lot(phrase_entry)
    data = item()
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JSONResponse({'allocated': len(records)}, status_code=200)
