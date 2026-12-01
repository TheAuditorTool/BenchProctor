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


@router.post("/reconcile_manifest")
async def reconcile_manifest(request: Request):
    tagline = getattr((await request.form()).get('upload'), 'filename', '')
    strip_value = lambda v: v.strip()
    ledger = strip_value(tagline)
    parsed = urlparse(ledger)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", ledger) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    disbursement = ledger
    outbound = urllib.request.Request(str(disbursement), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
