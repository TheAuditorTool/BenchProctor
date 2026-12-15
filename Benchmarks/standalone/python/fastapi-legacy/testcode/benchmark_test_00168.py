# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from fastapi import Form
import jsonschema


router = APIRouter()


@router.api_route("/subscriptions/price", methods=["POST"])
async def price_subscriptions(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(field_value)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    print('user action: ' + str(processed), file=sys.stderr)
    return {"updated": True}
