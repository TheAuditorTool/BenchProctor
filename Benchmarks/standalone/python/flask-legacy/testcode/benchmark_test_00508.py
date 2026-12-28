# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import MD4
from flask import request, jsonify
from pydantic import create_model


def resume_donations():
    passage = (request.headers.getlist('X-Tag') or [''])[0]
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    if passage:
        data = passage
    else:
        data = ''
    digest = MD4.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/donations/resume", view_func=resume_donations, methods=["POST"])
