# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import json
from flask import request, jsonify
from pydantic import create_model


class ShowAllocations(MethodView):
    def post(self):
        basic_user = request.authorization.username if request.authorization else ''
        basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
        options = {'value': '', 'mode': 'plain'} | {'value': basic_user}
        data = options['value']
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
