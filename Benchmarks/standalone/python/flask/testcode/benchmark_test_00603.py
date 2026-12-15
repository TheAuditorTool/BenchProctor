# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
from pydantic import create_model


class EstimateMilestones(MethodView):
    def post(self):
        nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
        data = str(nested_value)[:1048576]
        digest = hashlib.sha3_256(str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
