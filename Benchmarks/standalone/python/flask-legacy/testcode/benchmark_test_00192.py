# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import io
from flask import request, jsonify
from pydantic import create_model


class PlanPrices(MethodView):
    def post(self):
        user_id = request.args.get('id', '')
        user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
        data = ' '.join(str(user_id).split())
        digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
        return jsonify({'digest': str(digest)}), 200
