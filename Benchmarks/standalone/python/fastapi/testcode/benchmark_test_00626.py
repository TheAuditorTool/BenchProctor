# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
from pydantic import BaseModel
import urllib.parse
import jsonschema


class LogbookLeaf(BaseModel):
    payload: str = ''
class _RefuseRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(_RefuseRedirect))

router = APIRouter()


async def lock_bids(request: Request, req: LogbookLeaf):
    section = req.payload
    _request_doc = {'value': section}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    section = _request_doc['value']
    posting_part = {'value': '', 'mode': 'plain'} | {'value': section}
    data = posting_part['value']
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    outbound = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(outbound, timeout=10) as upstream:
        upstream.read()
    return {"updated": True}


router.add_api_route("/bids/lock", lock_bids, methods=["POST"])
