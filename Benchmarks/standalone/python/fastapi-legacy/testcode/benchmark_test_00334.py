# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import BaseModel
import jsonschema
import contextvars


class UserInput(BaseModel):
    payload: str = ''
_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.api_route("/parcels/rank", methods=["POST"])
async def rank_parcels(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    _request_value.set(json_value)
    data = _request_value.get()
    requests.head(str(data), allow_redirects=False, timeout=5)
    return {"updated": True}
