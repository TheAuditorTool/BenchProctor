# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import json
from flask import Blueprint, request, jsonify
import jsonschema
import importlib


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'
def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

bp = Blueprint("merge_window", __name__)


def merge_window():
    passage = request.authorization.username if request.authorization else ''
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    form = FormData(payload=passage)
    rendition = form.payload
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(rendition))
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/merge_window")(merge_window)
