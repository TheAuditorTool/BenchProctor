# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


async def cancel_plans(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_value.set(multipart_value)
    data = _request_value.get()
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    stream = io.FileIO(checked_path)
    return StreamingResponse(stream, media_type='application/octet-stream')


router.add_api_route("/plans/cancel", cancel_plans, methods=["POST"])
