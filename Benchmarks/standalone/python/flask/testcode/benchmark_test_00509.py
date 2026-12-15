# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify
from marshmallow import Schema, fields


def prioritize_claims():
    upload_name = request.files['upload'].filename
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    data = '%s' % (upload_name,)
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp


def init_app(app):
    app.add_url_rule("/claims/prioritize", view_func=prioritize_claims, methods=["POST"])
