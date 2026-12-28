# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import jsonschema
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

bp = Blueprint("merge_record", __name__)


@bp.post("/merge_record")
def merge_record():
    subject = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    parcel = ' '.join(str(subject).split())
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(parcel))
    return jsonify({'parsed': str(parsed)}), 200
