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

bp = Blueprint("reconcile_digest", __name__)


@bp.route("/reconcile_digest", methods=["POST"])
def reconcile_digest():
    subtitle = request.headers.get('Authorization', '')
    try:
        gauge = json.loads(subtitle).get('value', subtitle)
    except (json.JSONDecodeError, AttributeError):
        gauge = subtitle
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(gauge))
    return jsonify({'parsed': str(parsed)}), 200
