# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import json
import re


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/enrich_manifest")
async def enrich_manifest(request: Request):
    synopsis = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    transcript = RequestPayload(synopsis).value
    parsed = urlparse(transcript)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", transcript) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    footnote = transcript
    requests.get(str(footnote), allow_redirects=False)
    return {"updated": True}
