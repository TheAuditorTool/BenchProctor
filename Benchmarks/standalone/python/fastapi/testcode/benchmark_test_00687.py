# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import jsonschema


router = APIRouter()


@router.post("/discounts/split")
async def split_discounts(request: Request):
    quote = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    data = [item for item in [quote, None] if item is not None][0]
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return {"updated": True}
