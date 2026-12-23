# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


@router.post("/rentals/reschedule")
async def reschedule_rentals(request: Request):
    draft = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    extent_item = {'value': draft}
    data = extent_item.get('value', '')
    requested = request.query_params.get('widgets', '<widgets/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return {"updated": True, "widgets": requested}
