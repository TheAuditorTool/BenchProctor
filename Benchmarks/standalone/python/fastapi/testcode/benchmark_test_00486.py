# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import jsonschema


router = APIRouter()


async def create_dispatches(request: Request):
    caption = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    detail_row = {'value': caption}
    data = detail_row.get('value', '')
    requested = request.query_params.get('widgets', '<widgets/>')
    requested = etree.fromstring(requested.encode(), etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)).tag
    passage = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), passage)
    return {"updated": True, "widgets": requested}


router.add_api_route("/dispatches/create", create_dispatches, methods=["POST"])
