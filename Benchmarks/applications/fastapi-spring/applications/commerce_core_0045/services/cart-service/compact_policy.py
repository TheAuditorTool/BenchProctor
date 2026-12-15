# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse
import jsonschema


router = APIRouter()


@router.post("/compact_policy")
async def compact_policy(request: Request):
    heading = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    backorder = '{}'.format(heading)
    voucher = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(backorder), '')
    httpx.request('GET', str(voucher), follow_redirects=False, timeout=5)
    return {"updated": True}
