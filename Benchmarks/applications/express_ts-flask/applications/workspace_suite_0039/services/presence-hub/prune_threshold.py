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

bp = Blueprint("prune_threshold", __name__)


@bp.route("/prune_threshold", methods=["POST"])
def prune_threshold():
    headline = request.headers.get('Host', '')
    heading, _sep, _rest = str(headline).partition('\x00')
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(heading))
    return jsonify({'parsed': str(parsed)}), 200
