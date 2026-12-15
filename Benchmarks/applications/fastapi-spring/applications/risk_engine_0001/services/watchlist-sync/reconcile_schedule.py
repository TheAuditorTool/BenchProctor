# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


async def reconcile_schedule(request: Request):
    heading = request.headers.get('accept', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    if heading:
        grievance = heading
    else:
        grievance = ''
    outbound = urllib.request.Request(str(grievance), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


router.add_api_route("/reconcile_schedule", reconcile_schedule, methods=["POST"])
