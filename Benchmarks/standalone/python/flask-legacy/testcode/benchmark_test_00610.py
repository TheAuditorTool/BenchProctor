# SPDX-License-Identifier: Apache-2.0
from flask import session
from flask import request, jsonify


def estimate_payouts():
    field_value = request.form.get('field', '')
    data, portion, snapshot_card = str(field_value).partition('\x00')
    session['data'] = str(data)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/payouts/estimate", view_func=estimate_payouts, methods=["POST"])
