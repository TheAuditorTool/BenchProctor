# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re
from app_runtime import db


request_state: dict[str, str] = {}
class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.post("/compact_batch")
async def compact_batch(request: Request):
    note = db.fetch_one('SELECT text FROM comments LIMIT 1')
    request_state['last_input'] = note
    footnote = request_state['last_input']
    parsed = urlparse(footnote)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", footnote) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    preface = footnote
    outbound = urllib.request.Request(str(preface), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
