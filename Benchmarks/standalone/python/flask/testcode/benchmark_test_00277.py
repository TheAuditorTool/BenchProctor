# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
from pydantic import create_model
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

def merge_visits():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = str(raw_body)[:1048576]
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(data))
    return jsonify({'parsed': str(parsed)}), 200


def init_app(app):
    app.add_url_rule("/visits/merge", view_func=merge_visits, methods=["POST"])
