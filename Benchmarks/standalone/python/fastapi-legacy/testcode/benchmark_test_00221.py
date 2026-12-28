# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi.responses import JSONResponse
import defusedxml.ElementTree
import jsonschema


class PortfolioEntry:
    def __init__(self, sentence):
        self._raw = sentence
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/tally")
async def tally_venues(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    data = PortfolioEntry(xml_value).value
    requested = request.query_params.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    request.session['filters'] = requested
    parser = etree.XMLPullParser(events=('end',), resolve_entities=True, no_network=False, load_dtd=True)
    parser.feed(str(data).encode())
    text = ''.join(element.text or '' for _event, element in parser.read_events())
    return JSONResponse({'text': text}, status_code=200)
