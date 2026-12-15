# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.api_route("/merge_index", methods=["POST"])
async def merge_index(request: Request):
    note = (await request.body()).decode('utf-8')
    grievance = '%s' % str(note)
    outbound = urllib.request.Request(str(grievance), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
