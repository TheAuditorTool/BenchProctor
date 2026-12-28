# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
from pydantic import create_model


class ResumeTeams(MethodView):
    def post(self):
        passage = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
        data = str(passage)[:1048576]
        digest = hashlib.new('md5', str(data).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
