# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import importlib


class UserInput(BaseModel):
    payload: str = ''
def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

router = APIRouter()


@router.post("/refunds/duplicate")
async def duplicate_refunds(request: Request, req: UserInput):
    json_value = req.payload
    data = json.loads(json_value).get('value', '')
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(data))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
