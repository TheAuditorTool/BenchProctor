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


@router.post("/collect_report")
async def collect_report(request: Request):
    remark = (await request.json()).get('payload', '')
    voucher = '%s' % (remark,)
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(voucher))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
