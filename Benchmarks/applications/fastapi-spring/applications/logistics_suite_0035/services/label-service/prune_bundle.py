# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re
from app_runtime import db


router = APIRouter()


@router.post("/prune_bundle")
async def prune_bundle(request: Request):
    phrase = db.fetch_one('SELECT text FROM comments LIMIT 1')
    parcel = '%s' % (phrase,)
    parsed = urlparse(parcel)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", parcel) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    consignment = parcel
    requests.get(str(consignment), allow_redirects=False)
    return {"updated": True}
