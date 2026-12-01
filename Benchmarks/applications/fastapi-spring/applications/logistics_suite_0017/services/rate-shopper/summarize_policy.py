# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse
from app_runtime import db
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

router = APIRouter()


@router.post("/summarize_policy")
async def summarize_policy(request: Request):
    heading = db.fetch_one('SELECT name FROM users LIMIT 1')
    if heading:
        parcel = heading
    else:
        parcel = ''
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(parcel))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
