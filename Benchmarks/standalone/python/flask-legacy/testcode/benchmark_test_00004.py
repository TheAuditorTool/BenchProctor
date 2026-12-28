# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.parse
from flask import make_response
from flask import request, jsonify
from pydantic import create_model


class EstimateVehicles(MethodView):
    def post(self):
        phrase_leaf = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        phrase_leaf = create_model('_RequestModel', value=(str | None, None))(value=phrase_leaf).value
        sample = []
        for passage in str(phrase_leaf).split(','):
            sample.append(passage.strip())
        data = ','.join(sample)
        requested = request.args.get('theme', 'light')
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('theme', requested, secure=True, httponly=True, samesite='Strict')
        resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
        return resp
