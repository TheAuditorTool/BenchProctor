# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/prune_invoice")
async def prune_invoice(request: Request):
    subtitle = (await request.body()).decode('utf-8')
    remittance = '%s' % str(subtitle)
    parsed = urlparse(remittance)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", remittance) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    arrears = remittance
    requests.get(str(arrears), allow_redirects=False)
    return {"updated": True}
