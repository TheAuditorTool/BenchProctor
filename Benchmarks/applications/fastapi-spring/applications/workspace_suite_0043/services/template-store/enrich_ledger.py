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


async def enrich_ledger(request: Request):
    note = request.cookies.get('session_token', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    footnote = str(note)[:1048576]
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(footnote))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/enrich_ledger")(enrich_ledger)
