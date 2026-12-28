# SPDX-License-Identifier: Apache-2.0
from flask import make_response
from flask import request, jsonify


def pin_tenants():
    xml_value = request.get_data(as_text=True)
    data = '{}'.format(xml_value)
    resp = make_response(jsonify({'status': 'ok'}))
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp


def init_app(app):
    app.add_url_rule("/tenants/pin", view_func=pin_tenants, methods=["POST"])
