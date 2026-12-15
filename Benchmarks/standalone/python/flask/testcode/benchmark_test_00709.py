# SPDX-License-Identifier: Apache-2.0
import hmac
import os
from flask import request, jsonify
from pydantic import create_model


def show_badges():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = str(raw_body)[:1048576]
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), 'sha256').hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/badges/show", view_func=show_badges, methods=["POST"])
