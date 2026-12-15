# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.api_route("/rosters/reserve", methods=["POST"])
async def reserve_rosters(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    _request_value.set(tag_value)
    data = _request_value.get()
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    shutil.copy('/var/app/data/' + str(processed), '/var/app/exports/')
    return {"updated": True}
