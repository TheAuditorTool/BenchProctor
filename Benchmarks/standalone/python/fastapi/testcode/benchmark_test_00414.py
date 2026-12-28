# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
import jsonschema


router = APIRouter()


@router.api_route("/invoices/submit", methods=["POST"])
async def submit_invoices(request: Request):
    subject = request.headers.get('x-custom-header', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    strip_stack = {'value': subject}
    data = strip_stack.get('value', '')
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
