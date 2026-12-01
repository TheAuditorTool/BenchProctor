# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import urllib.request


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.post("/fetch_asset")
async def fetch_asset(request: Request):
    subject = (await request.body()).decode('utf-8')
    rendition = json.loads(subject).get('value', '')
    outbound = urllib.request.Request(str(rendition), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
