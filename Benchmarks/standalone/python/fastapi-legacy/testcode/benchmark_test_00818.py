# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


@router.post("/portfolios/update")
async def update_portfolios(request: Request):
    requested = request.query_params.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    data = '%s' % str(xml_value)
    paragraph_page = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), paragraph_page)
    return {"updated": True, "filters": requested}
