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


async def audit_bundle(request: Request):
    passage = ((await request.form()).getlist('tags') or [''])[0]
    rendition = str(passage).replace('\x00', '')
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(rendition))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/audit_bundle", audit_bundle, methods=["POST"])
