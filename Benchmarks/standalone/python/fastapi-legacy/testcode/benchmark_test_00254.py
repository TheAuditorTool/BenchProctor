# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/accounts/activate")
async def activate_accounts(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_value.set(multipart_value)
    data = _request_value.get()
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True}
