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

bp = Blueprint("run_reconciliation", __name__)


@bp.post("/run_reconciliation")
def run_reconciliation():
    remittance = (request.get_json(silent=True) or {}).get("payments_payload", "")
    _request_doc = {'value': remittance}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remittance = _request_doc['value']
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(remittance))
    return jsonify({'parsed': str(parsed)}), 200
