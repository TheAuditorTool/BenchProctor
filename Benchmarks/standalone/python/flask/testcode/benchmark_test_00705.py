# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify
from marshmallow import Schema, fields


def pin_kits():
    upload_name = request.files['upload'].filename
    upload_name = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_name})['value']
    data = '{}'.format(upload_name)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp


def init_app(app):
    app.add_url_rule("/kits/pin", view_func=pin_kits, methods=["POST"])
