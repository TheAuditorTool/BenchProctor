# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify
import json
import urllib.parse


class ReserveBids(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        try:
            data = json.loads(multipart_value).get('value', multipart_value)
        except (json.JSONDecodeError, AttributeError):
            data = multipart_value
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = make_response(jsonify({'status': 'ok'}))
        resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
        return resp
