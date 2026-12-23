# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.post("/compact_index")
async def compact_index(request: Request):
    blurb = (await request.form()).get('field', '')
    kind = 'json' if str(blurb).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            inquiry = str(blurb).strip()
        case _:
            inquiry = str(blurb)
    outbound = urllib.request.Request(str(inquiry), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
