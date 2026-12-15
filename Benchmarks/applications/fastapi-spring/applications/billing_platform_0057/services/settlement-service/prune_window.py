# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from fastapi.responses import FileResponse
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/prune_window")
async def prune_window(request: Request):
    caption = request.headers.get('x-custom-header', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    form = FormData(payload=caption)
    remittance = form.payload
    return FileResponse('/var/app/data/' + str(remittance))
