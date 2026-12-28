# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
import json
from pydantic import create_model


class SummarizeBids(MethodView):
    def post(self):
        entry = request.form.get('field', '')
        entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
        try:
            data = json.loads(entry).get('value', entry)
        except (json.JSONDecodeError, AttributeError):
            data = entry
        digest = hashlib.md5(str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
