# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
import jsonschema


router = APIRouter()


@router.post("/track")
async def track_proposals(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = str(raw_body).replace('\x00', '')
    return Response(headers={'Refresh': '0; url=' + str(data)})
