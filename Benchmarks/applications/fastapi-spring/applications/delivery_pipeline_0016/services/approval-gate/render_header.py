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


async def render_header(request: Request):
    synopsis = (await request.json()).get('payload', '')
    if synopsis:
        summary = synopsis
    else:
        summary = ''
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(summary))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/render_header", render_header, methods=["POST"])
