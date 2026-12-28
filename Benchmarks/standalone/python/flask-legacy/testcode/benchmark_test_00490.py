# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import BLAKE2b
from flask import request, jsonify
from pydantic import create_model


def notify_programs():
    page = (request.headers.getlist('X-Tag') or [''])[0]
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    if page:
        data = page
    else:
        data = ''
    digest = BLAKE2b.new(data=str(data).encode(), digest_bits=256).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/programs/notify", view_func=notify_programs, methods=["POST"])
