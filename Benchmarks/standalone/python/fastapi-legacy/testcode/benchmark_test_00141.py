# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
import jsonschema


router = APIRouter()


@router.post("/pin")
async def pin_plans(request: Request, field: str = Form('')):
    text = field
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    data = ','.join(map(str.strip, str(text).split(',')))
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
