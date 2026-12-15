# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

bp = Blueprint("record_consent", __name__)


@bp.post("/record_consent")
def record_consent():
    wording = (request.get_json(silent=True) or {}).get("identity_payload", "")
    wording = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': wording})['value']
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(wording))
    return jsonify({'parsed': str(parsed)}), 200
