# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

bp = Blueprint("roll_digest", __name__)


@bp.route("/roll_digest", methods=["POST"])
def roll_digest():
    snippet = (request.get_json(silent=True) or {}).get("messaging_payload", "")
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(snippet))
    return jsonify({'parsed': str(parsed)}), 200
