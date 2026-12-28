# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import jsonschema


router = APIRouter()


async def transfer_warehouses(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    chunk = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = chunk['value']
    notice_lot = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), notice_lot)
    return {"updated": True}


router.add_api_route("/warehouses/transfer", transfer_warehouses, methods=["POST"])
