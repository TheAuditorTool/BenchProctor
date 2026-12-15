# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
from pydantic import create_model


class MergeBids(MethodView):
    def post(self):
        user_id = request.args.get('id', '')
        user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
        digest = hashlib.new('sha3_256', str(user_id).encode()).hexdigest()
        return jsonify({'digest': str(digest)}), 200
