# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

router = APIRouter()


@router.post("/render_digest")
async def render_digest(request: Request):
    notice = (await request.body()).decode('utf-8')
    kind = 'json' if str(notice).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            gauge = str(notice).strip()
        case _:
            gauge = str(notice)
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(gauge))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
