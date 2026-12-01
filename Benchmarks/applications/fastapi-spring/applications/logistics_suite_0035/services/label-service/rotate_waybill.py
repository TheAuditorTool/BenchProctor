# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import socket
import urllib.parse
import re


router = APIRouter()


@router.post("/rotate_waybill")
async def rotate_waybill(request: Request):
    phrase = request.headers.get('origin', '')
    kind = 'json' if str(phrase).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            parcel = str(phrase).strip()
        case _:
            parcel = str(phrase)
    parsed = urlparse(parcel)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", parcel) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    consignment = parcel
    s = socket.create_connection((urllib.parse.urlparse(str(consignment)).hostname, 80))
    s.close()
    return {"updated": True}
