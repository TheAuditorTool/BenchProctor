# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
import urllib.parse


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.post("/publish_receipt")
async def publish_receipt(request: Request):
    excerpt = (await request.body()).decode('utf-8')
    persona = '{}'.format(excerpt)
    wording = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    outbound = urllib.request.Request(str(wording), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
