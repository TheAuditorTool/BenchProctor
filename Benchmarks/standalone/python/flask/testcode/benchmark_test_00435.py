# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
from marshmallow import Schema, fields


def prioritize_guests():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
    def arrange_batch(excerpt):
        return excerpt.strip()
    data = arrange_batch(forwarded_host)
    requested = request.args.get('theme', 'light')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('__Secure-theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Host-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp


def init_app(app):
    app.add_url_rule("/guests/prioritize", view_func=prioritize_guests, methods=["POST"])
