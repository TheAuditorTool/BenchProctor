# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.request
from pydantic import BaseModel
import urllib.parse
import jsonschema


class RegisterLine(BaseModel):
    payload: str = ''
class BookletCard(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(BookletCard))

router = APIRouter()


@router.post("/reopen")
async def reopen_allocations(request: Request, req: RegisterLine):
    passage_row = req.payload
    _request_doc = {'value': passage_row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage_row = _request_doc['value']
    def deliver_lot(chunk):
        return chunk.strip()
    data = deliver_lot(passage_row)
    requested = request.query_params.get('section', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    extent = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(extent, timeout=10) as fragment:
        fragment.read()
    return {"updated": True, "section": requested}
