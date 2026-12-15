# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
import io
from pydantic import create_model


def reserve_positions():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    buffer = io.StringIO()
    buffer.write(str(tag_value))
    data = buffer.getvalue()
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/positions/reserve", view_func=reserve_positions, methods=["POST"])
