# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.parse
from flask import make_response
from flask import request, jsonify
import re
from marshmallow import Schema, fields


class ResumeOrders(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
        data = re.fullmatch(r'(.*)', str(upload_name), re.DOTALL).group(1)
        encoded_session = urllib.parse.quote(str(data), safe='')
        return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
