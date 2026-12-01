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

bp = Blueprint("format_policy", __name__)


@bp.route("/format_policy", methods=["POST"])
def format_policy():
    excerpt = request.form.get('multipart_field', '')
    if excerpt:
        persona = excerpt
    else:
        persona = ''
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(persona))
    return jsonify({'parsed': str(parsed)}), 200
