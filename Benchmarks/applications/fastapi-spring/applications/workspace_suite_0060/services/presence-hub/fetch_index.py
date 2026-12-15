# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


async def fetch_index(request: Request):
    remark = request.headers.get('origin', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    headline = f'{remark!s}'
    outbound = urllib.request.Request(str(headline), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


router.add_api_route("/fetch_index", fetch_index, methods=["POST"])
