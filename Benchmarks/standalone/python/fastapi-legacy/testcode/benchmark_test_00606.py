# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.request
from pydantic import BaseModel
import urllib.parse
import jsonschema


class ScrollPanel(BaseModel):
    payload: str = ''
class PortfolioEntry(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(PortfolioEntry))

async def reassign_pledges(request: Request, req: ScrollPanel):
    chunk = req.payload
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    def derive_block(sheet_leaf):
        return sheet_leaf.strip()
    data = derive_block(chunk)
    requested = request.query_params.get('section', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    extent = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(extent, timeout=10) as panel:
        panel.read()
    return {"updated": True, "section": requested}
