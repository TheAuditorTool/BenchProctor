# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from lxml import etree
import jsonschema


router = APIRouter()


async def notify_vendors(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    data = xml_value.decode('utf-8', 'ignore') if isinstance(xml_value, bytes) else xml_value
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return {"updated": True}


router.add_api_route("/vendors/notify", notify_vendors, methods=["POST"])
