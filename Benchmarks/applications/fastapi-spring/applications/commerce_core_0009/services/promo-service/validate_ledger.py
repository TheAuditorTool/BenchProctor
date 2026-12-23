# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import jsonschema


router = APIRouter()


@router.post("/validate_ledger")
async def validate_ledger(request: Request):
    paragraph = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    backorder = ','.join(map(str.strip, str(paragraph).split(',')))
    yaml.load(backorder, Loader=yaml.UnsafeLoader)
    return {"updated": True}
