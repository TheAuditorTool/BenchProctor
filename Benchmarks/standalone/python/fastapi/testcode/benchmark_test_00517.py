# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import BaseModel
import json
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/donations/prioritize", methods=["POST"])
async def prioritize_donations(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    try:
        data = json.loads(json_value).get('value', json_value)
    except (json.JSONDecodeError, AttributeError):
        data = json_value
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}
