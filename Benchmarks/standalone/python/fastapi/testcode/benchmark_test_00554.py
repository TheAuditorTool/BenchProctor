# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


@router.post("/detail")
async def detail_seasons(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    requested = request.query_params.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
    draft = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(xml_value).encode(), draft)
    return {"updated": True, "widgets": requested}
