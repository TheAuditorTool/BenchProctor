# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


@router.post("/confirm")
async def confirm_trainings(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    extent_item = 'json' if str(xml_value).lstrip().startswith('{') else 'text'
    match extent_item:
        case 'json':
            data = str(xml_value).strip()
        case _:
            data = str(xml_value)
    requested = request.query_params.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    page_strip = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), page_strip)
    return {"updated": True, "widgets": requested}
