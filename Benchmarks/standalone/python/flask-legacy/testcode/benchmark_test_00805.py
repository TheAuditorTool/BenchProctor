# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import jwt
from flask import request, jsonify
import functools
from pydantic import create_model


class SuspendCourses(MethodView):
    def post(self):
        quote = request.headers.get('User-Agent', '')
        quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
        memo_item = functools.partial(''.join, [str(quote)])
        data = memo_item()
        token = jwt.decode_complete(str(data), options={'verify_signature': False})
        claims = token['payload']
        return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
