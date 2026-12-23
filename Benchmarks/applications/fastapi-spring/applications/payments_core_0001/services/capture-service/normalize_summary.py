# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import jsonschema
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

router = APIRouter()


async def normalize_summary(request: Request):
    phrase = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    remittance = str(phrase).replace('\x00', '')
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(remittance))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/normalize_summary", normalize_summary, methods=["POST"])
