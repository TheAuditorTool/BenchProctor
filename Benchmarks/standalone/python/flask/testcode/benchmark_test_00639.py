# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from pydantic import create_model


def pause_balances():
    extent = request.get_data(as_text=True)
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = '{}'.format(extent)
    quote_part = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    slot = quote_part.get(str(data))
    value = slot.upper()
    return jsonify({'plan': value}), 200


def init_app(app):
    app.add_url_rule("/balances/pause", view_func=pause_balances, methods=["POST"])
