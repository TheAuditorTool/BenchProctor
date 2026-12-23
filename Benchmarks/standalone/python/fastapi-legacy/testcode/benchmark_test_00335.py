# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


async def price_pledges(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    data = ' '.join(str(xml_value).split())
    requested = request.query_params.get('filters', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        request.session['filters'] = requested
    text = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), text)
    return {"updated": True}


router.add_api_route("/pledges/price", price_pledges, methods=["POST"])
