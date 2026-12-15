# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from lxml import etree
import jsonschema


router = APIRouter()


@router.post("/pin")
async def pin_leases(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    match {'value': multipart_value}:
        case {'value': data}:
            pass
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return {"updated": True}
