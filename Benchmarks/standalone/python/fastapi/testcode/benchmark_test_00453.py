# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import json
import jsonschema


@dataclass
class AlbumPanel:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/articles/reassign", methods=["POST"])
async def reassign_articles(request: Request):
    phrase = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    fragment_panel = AlbumPanel(payload=phrase)
    data = fragment_panel.payload
    request.app.state.active_tenant = str(data)
    return {"updated": True}
