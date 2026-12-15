# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import base64
import json
from flask import jsonify
from pydantic import create_model


class UnlockShipments(MethodView):
    def post(self, path_param):
        path_value = path_param
        path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
        data = str(path_value).replace('\x00', '')
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
