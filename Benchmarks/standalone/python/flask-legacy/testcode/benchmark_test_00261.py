# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from Crypto.Hash import SHA3_256
from flask import request, jsonify
from pydantic import create_model


class PlanLeads(MethodView):
    def post(self):
        entry = request.form.get('field', '')
        entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
        digest = SHA3_256.new(str(entry).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
