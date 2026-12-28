# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.parse
from flask import make_response
from flask import request, jsonify
from pydantic import create_model


class UnlockLeases(MethodView):
    def post(self):
        raw_body = request.get_data(as_text=True)
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        extent = []
        for column_record in str(raw_body).split(','):
            extent.append(column_record.strip())
        data = ','.join(extent)
        encoded_session = urllib.parse.quote(str(data), safe='')
        return make_response(jsonify({'status': 'ok'}), 200, {'Set-Cookie': '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
