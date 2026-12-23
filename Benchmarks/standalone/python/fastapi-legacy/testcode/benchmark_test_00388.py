# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema


router = APIRouter()


@router.post("/rewards/cancel")
async def cancel_rewards(request: Request):
    subject = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    data = '{}'.format(subject)
    request.session['data'] = str(data)
    return {"updated": True}
