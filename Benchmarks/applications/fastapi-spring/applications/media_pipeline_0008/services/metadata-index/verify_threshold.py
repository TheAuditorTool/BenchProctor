# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from app_runtime import redis_client
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

router = APIRouter()


@router.post("/verify_threshold")
async def verify_threshold(request: Request):
    note = redis_client.get('user_data')
    montage = '%s' % str(note)
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(montage))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
