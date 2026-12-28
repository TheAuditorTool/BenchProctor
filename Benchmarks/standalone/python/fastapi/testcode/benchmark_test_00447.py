# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
import socket
import urllib.parse
import jsonschema


class ChronicleRecord(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/terms/publish", methods=["POST"])
async def publish_terms(request: Request, req: ChronicleRecord):
    note = req.payload
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    def restate_piece(item):
        yield item
    data = next(restate_piece(note))
    page_leaf = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = page_leaf.get(str(data), 'https://status.pycdn.io/health')
    topic = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    topic.close()
    return {"updated": True}
