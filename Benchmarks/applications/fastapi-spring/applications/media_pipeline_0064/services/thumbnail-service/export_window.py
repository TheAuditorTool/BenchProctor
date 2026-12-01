# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import re


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.post("/export_window")
async def export_window(request: Request):
    caption = request.headers.get('x-custom-header', '')
    strip_value = lambda v: v.strip()
    montage = strip_value(caption)
    parsed = urlparse(montage)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", montage) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    rendition = montage
    outbound = urllib.request.Request(str(rendition), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
