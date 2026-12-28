# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import BaseModel
import jsonschema


class LogbookField(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/vendors/confirm", methods=["POST"])
async def confirm_vendors(request: Request, req: LogbookField):
    panel = req.payload
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    data = [passage_leaf for passage_leaf in [panel, None] if passage_leaf is not None][0]
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return {"updated": True}
