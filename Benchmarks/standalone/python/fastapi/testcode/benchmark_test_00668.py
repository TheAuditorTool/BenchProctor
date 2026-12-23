# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse


router = APIRouter()


@router.post("/forecasts/extend")
async def extend_forecasts(request: Request):
    item = getattr((await request.form()).get('upload'), 'filename', '')
    match {'value': item}:
        case {'value': data}:
            pass
    subject_strip = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = subject_strip.get(str(data), 'https://status.pycdn.io/health')
    clause = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    clause.close()
    return {"updated": True}
