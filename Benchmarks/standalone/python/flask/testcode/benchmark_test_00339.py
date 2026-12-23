# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import make_response
from flask import request, jsonify
from marshmallow import Schema, fields


class FinalizeInstallments(MethodView):
    def post(self):
        forwarded_host = request.headers.get('X-Forwarded-Host', '')
        forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
        def arrange_field(excerpt):
            return excerpt.strip()
        data = arrange_field(forwarded_host)
        requested = request.args.get('theme', 'light')
        resp = make_response(jsonify({'status': 'ok'}))
        resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
        resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
        return resp
