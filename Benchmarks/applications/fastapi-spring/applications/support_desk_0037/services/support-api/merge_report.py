# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
import urllib.parse


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


async def merge_report(request: Request):
    tagline = (await request.body()).decode('utf-8')
    fields = {'value': tagline}
    inquiry = fields.get('value', '')
    grievance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(inquiry), '')
    outbound = urllib.request.Request(str(grievance), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


router.post("/merge_report")(merge_report)
