# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


async def export_record(request: Request):
    snippet = getattr((await request.form()).get('upload'), 'filename', '')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    snippet = destinations.get(str(snippet), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(snippet), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


router.post("/export_record")(export_record)
