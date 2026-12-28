# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema
import importlib


def unfold_group(column):
    fragment_leaf = column.pop('__type__', None)
    if fragment_leaf is None:
        return column
    element, _, tile = fragment_leaf.rpartition('.')
    return getattr(importlib.import_module(element), tile)(**column)

router = APIRouter()


@router.post("/merge")
async def merge_listings(request: Request):
    text = (await request.body()).decode('utf-8')
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    portion_stack = json.JSONDecoder(object_hook=unfold_group).decode(str(text))
    return JSONResponse({'parsed': str(portion_stack)}, status_code=200)
