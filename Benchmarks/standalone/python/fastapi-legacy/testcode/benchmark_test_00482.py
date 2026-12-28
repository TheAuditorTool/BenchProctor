# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi import HTTPException
from dataclasses import dataclass
import jsonschema


@dataclass
class NotebookExtent:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.api_route("/collections/transfer", methods=["POST"])
async def transfer_collections(request: Request):
    strip = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    strip = _request_doc['value']
    sheet_page = NotebookExtent(payload=strip)
    data = sheet_page.payload
    card_entry = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = card_entry.get(str(data), '/')
    raise HTTPException(status_code=303, headers={'Location': str(data)})
