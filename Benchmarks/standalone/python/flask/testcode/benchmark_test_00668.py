# SPDX-License-Identifier: Apache-2.0
from flask import session
import re
from flask import request, jsonify
from pydantic import create_model


def hold_carts():
    tile = request.args.get('id', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    data = str(tile).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    session['data'] = str(data)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/carts/hold", view_func=hold_carts, methods=["POST"])
