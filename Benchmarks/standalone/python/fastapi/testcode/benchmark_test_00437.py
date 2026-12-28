# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


@router.post("/purchases/review")
async def review_purchases(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    field = 'json' if str(xml_value).lstrip().startswith('{') else 'text'
    match field:
        case 'json':
            data = str(xml_value).strip()
        case _:
            data = str(xml_value)
    requested = request.query_params.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    item_panel = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    etree.fromstring(str(data).encode(), item_panel)
    return {"updated": True, "widgets": requested}
