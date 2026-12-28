# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import io
import jsonschema
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

router = APIRouter()


async def export_roster(request: Request):
    passage = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(passage))
    heading = buffer.getvalue()
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(heading))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/export_roster", export_roster, methods=["POST"])
