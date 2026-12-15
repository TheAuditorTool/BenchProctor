# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
import json
import urllib.parse
from pydantic import create_model


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.post("/compact_index")
async def compact_index(request: Request):
    heading = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    ledger = ','.join(map(str.strip, str(heading).split(',')))
    disbursement = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(ledger), '')
    outbound = urllib.request.Request(str(disbursement), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
