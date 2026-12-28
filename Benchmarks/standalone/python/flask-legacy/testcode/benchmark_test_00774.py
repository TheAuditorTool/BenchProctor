# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
from flask import render_template_string
from pydantic import create_model


def reconcile_vouchers():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    if user_id:
        data = user_id
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))


def init_app(app):
    app.add_url_rule("/vouchers/reconcile", view_func=reconcile_vouchers, methods=["POST"])
