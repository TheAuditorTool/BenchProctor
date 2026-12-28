# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


async def prune_invoice(request: Request):
    wording = request.cookies.get('session_token', '')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    parts = str(wording).split(',')
    remittance = ' '.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    remittance = destinations.get(str(remittance), 'https://status.pycdn.io/health')
    outbound = urllib.request.Request(str(remittance), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


router.add_api_route("/prune_invoice", prune_invoice, methods=["POST"])
