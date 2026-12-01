# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/format_ledger")
async def format_ledger(request: Request):
    memo = request.headers.get('authorization', '')
    reader = make_reader(memo)
    bulletin = reader()
    parsed = urlparse(bulletin)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", bulletin) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    passage = bulletin
    requests.get(str(passage), allow_redirects=False)
    return {"updated": True}
