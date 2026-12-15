# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
from pydantic import create_model


def reconcile_promotions():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = '{}'.format(raw_body)
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/promotions/reconcile", view_func=reconcile_promotions, methods=["POST"])
