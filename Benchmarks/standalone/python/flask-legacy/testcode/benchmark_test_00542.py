# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import urllib.parse
from flask import make_response
from flask import request, jsonify
from pydantic import create_model


class ReopenProposals(MethodView):
    def post(self):
        memo = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
        memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
        snapshot_page = []
        for row in str(memo).split(','):
            snapshot_page.append(row.strip())
        data = ','.join(snapshot_page)
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = make_response(jsonify({'status': 'ok'}))
        resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
        return resp
