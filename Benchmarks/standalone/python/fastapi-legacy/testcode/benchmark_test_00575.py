# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import Form
import jsonschema


router = APIRouter()


async def detail_periods(request: Request, field: str = Form('')):
    text = field
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    data = ','.join(map(str.strip, str(text).split(',')))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}


router.add_api_route("/periods/detail", detail_periods, methods=["POST"])
