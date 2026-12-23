# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import re
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

router = APIRouter()


@router.api_route("/rotate_bundle", methods=["POST"])
async def rotate_bundle(request: Request):
    memo = request.headers.get('accept', '')
    subject = re.fullmatch(r'(.*)', str(memo), re.DOTALL).group(1)
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(subject))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
