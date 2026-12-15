# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/vehicles/publish")
async def publish_vehicles(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    data = ' '.join(str(xml_value).split())
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JSONResponse({'allocated': len(records)}, status_code=200)
