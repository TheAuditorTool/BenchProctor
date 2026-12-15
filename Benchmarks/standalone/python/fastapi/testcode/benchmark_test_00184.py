# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import BaseModel
import contextvars


class UserInput(BaseModel):
    payload: str = ''
_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/courses/restore")
async def restore_courses(request: Request, req: UserInput):
    json_value = req.payload
    _request_value.set(json_value)
    data = _request_value.get()
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True}
