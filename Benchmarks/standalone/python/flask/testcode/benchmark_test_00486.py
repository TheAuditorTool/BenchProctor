# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify
from marshmallow import Schema, fields


def cancel_batches():
    detail = request.files['upload'].filename
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    def adapt_panel(item):
        yield item
    data = next(adapt_panel(detail))
    requested = request.args.get('view', 'default')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.add('Set-Cookie', '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp


def init_app(app):
    app.add_url_rule("/batches/cancel", view_func=cancel_batches, methods=["POST"])
