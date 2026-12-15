# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import json
from flask import request, jsonify
import io


class RateMemberships(MethodView):
    def post(self):
        xml_value = request.get_data(as_text=True)
        buffer = io.StringIO()
        buffer.write(str(xml_value))
        data = buffer.getvalue()
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
