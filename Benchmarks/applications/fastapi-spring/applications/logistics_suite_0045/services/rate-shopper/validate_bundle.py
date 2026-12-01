# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/validate_bundle")
async def validate_bundle(request: Request):
    preface = (await request.body()).decode('utf-8')
    parcel, _sep, _rest = str(preface).partition('\x00')
    parsed = urlparse(parcel)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", parcel) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    consignment = parcel
    requests.get(str(consignment), allow_redirects=False)
    return {"updated": True}
