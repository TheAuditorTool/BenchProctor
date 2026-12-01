# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import urllib.request


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'
class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.post("/load_batch")
async def load_batch(request: Request):
    heading = (await request.body()).decode('utf-8')
    form = FormData(payload=heading)
    handshake = form.payload
    outbound = urllib.request.Request(str(handshake), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
