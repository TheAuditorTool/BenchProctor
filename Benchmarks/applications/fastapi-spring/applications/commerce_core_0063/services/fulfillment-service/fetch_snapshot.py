# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


async def fetch_snapshot(request: Request):
    snippet = (await request.body()).decode('utf-8')
    match {'value': snippet}:
        case {'value': voucher}:
            pass
    outbound = urllib.request.Request(str(voucher), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


router.post("/fetch_snapshot")(fetch_snapshot)
