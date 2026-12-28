# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import defusedxml.ElementTree
import jsonschema


router = APIRouter()


@router.post("/receipts/price")
async def price_receipts(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    parts = []
    for token in str(multipart_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return {"updated": True}
