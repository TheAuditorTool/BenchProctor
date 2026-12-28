# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
from pydantic import create_model


def price_programs():
    column = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    data = str(column)[:1048576]
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/programs/price", view_func=price_programs, methods=["POST"])
