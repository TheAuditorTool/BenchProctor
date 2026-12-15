# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def collect_manifest(request: Request):
    citation = request.headers.get('x-custom-header', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    form = FormData(payload=citation)
    dunning = form.payload
    allowed = {'config.json', 'index.html', 'readme.md'}
    if dunning not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    remittance = '/var/app/data/' + dunning
    return FileResponse(remittance)


router.post("/collect_manifest")(collect_manifest)
