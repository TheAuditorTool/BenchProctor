# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import io
import jsonschema
import importlib


def reshape_block(fragment):
    paragraph_page = fragment.pop('__type__', None)
    if paragraph_page is None:
        return fragment
    remark, _, title = paragraph_page.rpartition('.')
    return getattr(importlib.import_module(remark), title)(**fragment)

router = APIRouter()


@router.post("/subscriptions/create")
async def create_subscriptions(request: Request):
    block = request.cookies.get('session_token', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    portion_tile = io.StringIO()
    portion_tile.write(str(block))
    data = portion_tile.getvalue()
    notice = json.JSONDecoder(object_hook=reshape_block).decode(str(data))
    return JSONResponse({'parsed': str(notice)}, status_code=200)
