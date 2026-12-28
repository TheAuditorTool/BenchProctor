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

bp = Blueprint("quote_shipment", __name__)


@bp.post("/quote_shipment")
def quote_shipment():
    summary = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(summary))
    return jsonify({'parsed': str(parsed)}), 200
