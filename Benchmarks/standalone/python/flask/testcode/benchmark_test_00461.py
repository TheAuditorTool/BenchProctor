# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import json
from flask import request, jsonify
import importlib


def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

class RankFulfillments(MethodView):
    def post(self):
        cookie_value = request.cookies.get('session_token', '')
        parts = []
        for token in str(cookie_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(data))
        return jsonify({'parsed': str(parsed)}), 200
