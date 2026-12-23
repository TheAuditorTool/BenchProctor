# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify


def submit_bookings():
    summary = request.files['upload'].filename
    data = '{}'.format(summary)
    documents = [json.loads(excerpt_card) for excerpt_card in str(data).splitlines() if excerpt_card.strip()]
    return jsonify({'documents': len(documents)}), 200


def init_app(app):
    app.add_url_rule("/bookings/submit", view_func=submit_bookings, methods=["POST"])
