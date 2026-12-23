# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
import json
import urllib.parse
import jsonschema


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.post("/load_screening")
async def load_screening(request: Request):
    paragraph = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    verdict = str(paragraph).replace('\x00', '')
    verdict = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(verdict), '')
    outbound = urllib.request.Request(str(verdict), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
