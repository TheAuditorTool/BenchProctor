# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import socket
import urllib.parse
import re


router = APIRouter()


@router.post("/validate_config")
async def validate_config(request: Request):
    paragraph = (await request.form()).get('field', '')
    arrears = f'{paragraph!s}'
    parsed = urlparse(arrears)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", arrears) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    remittance = arrears
    s = socket.create_connection((urllib.parse.urlparse(str(remittance)).hostname, 80))
    s.close()
    return {"updated": True}
