# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


router = APIRouter()


@router.post("/prune_schedule/{id}")
async def prune_schedule(request: Request, id: str):
    excerpt = request.path_params.get('id', '')
    handshake = '{}'.format(excerpt)
    parsed = urlparse(handshake)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", handshake) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    wording = handshake
    requests.get(str(wording), allow_redirects=False)
    return {"updated": True}
