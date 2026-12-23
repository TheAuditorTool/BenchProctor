# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify
import urllib.parse
from marshmallow import Schema, fields


class SplitLeases(MethodView):
    def post(self):
        requested = request.args.get('view', 'default')
        tile = request.files['upload'].filename
        tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
        extent_sheet = list(str(tile).split(','))
        fragment = []
        while extent_sheet:
            fragment.append(extent_sheet.pop(0).strip())
        data = ','.join(fragment)
        encoded_session = urllib.parse.quote(str(data), safe='')
        resp = make_response(jsonify({'status': 'ok'}))
        resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
        resp.set_cookie('__Host-view', requested, secure=True, httponly=True, samesite='Strict')
        return resp
