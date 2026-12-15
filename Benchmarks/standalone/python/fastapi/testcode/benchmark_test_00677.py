# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.post("/dispatches/reconcile")
async def reconcile_dispatches(request: Request):
    user_id = request.query_params.get('id', '')
    data = str(user_id)[:1048576]
    processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    outbound = urllib.request.Request(str(processed), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
