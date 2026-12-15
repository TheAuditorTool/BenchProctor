# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import jwt
from flask import request, jsonify


class AssignAssets(MethodView):
    def post(self):
        host_value = request.headers.get('Host', '')
        data = ' '.join(str(host_value).split())
        token = jwt.decode_complete(str(data), options={'verify_signature': False})
        claims = token['payload']
        return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
