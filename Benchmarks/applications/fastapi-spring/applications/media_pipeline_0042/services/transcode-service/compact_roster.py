# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema
import importlib


def make_reader(raw):
    def read():
        return raw.strip()
    return read
def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

router = APIRouter()


async def compact_roster(request: Request):
    remark = request.query_params.get('id', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    reader = make_reader(remark)
    rendition = reader()
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(rendition))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/compact_roster")(compact_roster)
