# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/lock")
async def lock_appointments(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_value.set(xml_value)
    data = _request_value.get()
    eval(str(data))
    return {"updated": True}
