# SPDX-License-Identifier: Apache-2.0
import urllib.parse
from flask import make_response
from flask import request, jsonify


def schedule_discounts():
    multipart_value = request.form.get('multipart_field', '')
    fields = {'value': multipart_value}
    data = fields.get('value', '')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = make_response(jsonify({'status': 'ok'}))
    resp.headers.add('Set-Cookie', '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp


def init_app(app):
    app.add_url_rule("/discounts/schedule", view_func=schedule_discounts, methods=["POST"])
