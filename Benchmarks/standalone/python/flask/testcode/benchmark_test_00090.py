# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.parse
from flask import make_response
from flask import request, jsonify
from marshmallow import Schema, fields


class CancelLocations(MethodView):
    def post(self):
        forwarded_host = request.headers.get('X-Forwarded-Host', '')
        forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
        data = '{}'.format(forwarded_host)
        encoded_session = urllib.parse.quote(str(data), safe='')
        return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
