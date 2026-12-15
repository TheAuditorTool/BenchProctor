# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import io
from pydantic import create_model


def reserve_subscriptions():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    buffer = io.StringIO()
    buffer.write(str(upload_text))
    data = buffer.getvalue()
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/subscriptions/reserve", view_func=reserve_subscriptions, methods=["POST"])
