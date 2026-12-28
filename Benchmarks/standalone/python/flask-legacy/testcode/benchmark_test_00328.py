# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
import json
from pydantic import create_model


class SplitBookings(MethodView):
    def post(self):
        excerpt = request.form.get('field', '')
        excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
        try:
            data = json.loads(excerpt).get('value', excerpt)
        except (json.JSONDecodeError, AttributeError):
            data = excerpt
        digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
        return jsonify({'digest': str(digest)}), 200
