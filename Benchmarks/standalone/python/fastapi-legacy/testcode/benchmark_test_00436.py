# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
import jsonschema


router = APIRouter()


@router.api_route("/donations/hold", methods=["POST"])
async def hold_donations(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    data = ','.join(map(str.strip, str(upload_text).split(',')))
    raise HTTPException(status_code=303, headers={'Location': str(data)})
