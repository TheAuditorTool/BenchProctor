# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

router = APIRouter()


@router.post("/rotate_config")
async def rotate_config(request: Request):
    note = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    ledger = '%s' % str(note)
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(ledger))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
