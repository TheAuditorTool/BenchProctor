# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
import urllib.parse
import jsonschema


class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


@router.api_route("/summarize_threshold", methods=["POST"])
async def summarize_threshold(request: Request):
    snippet = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    gauge = f'{snippet!s}'
    gauge = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(gauge), '')
    outbound = urllib.request.Request(str(gauge), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}
