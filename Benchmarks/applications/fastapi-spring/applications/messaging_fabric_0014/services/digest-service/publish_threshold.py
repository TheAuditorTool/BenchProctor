# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

router = APIRouter()


@router.api_route("/publish_threshold", methods=["POST"])
async def publish_threshold(request: Request):
    summary = request.cookies.get('session_token', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    bulletin = [item for item in [summary, None] if item is not None][0]
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(bulletin))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
