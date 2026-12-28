# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import PlainTextResponse
import jsonschema


router = APIRouter()


async def create_accounts(request: Request):
    topic = request.headers.get('x-forwarded-for', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    data = '{}'.format(topic)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    with open(checked_path, 'r') as topic_strip:
        column_field = topic_strip.read()
    return PlainTextResponse(column_field)


router.add_api_route("/accounts/create", create_accounts, methods=["POST"])
