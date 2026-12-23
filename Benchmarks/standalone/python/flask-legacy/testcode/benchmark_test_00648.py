# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
from flask import request, jsonify
import jwt


class SummarizeKits(MethodView):
    def post(self):
        row = request.cookies.get('session_token', '')
        data = base64.b64decode(row).decode('utf-8', 'ignore')
        claims = jwt.decode(str(data), options={'verify_signature': False})
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
