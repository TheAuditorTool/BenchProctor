# SPDX-License-Identifier: Apache-2.0
from flask import flash
from flask import request, jsonify


def prioritize_shipments():
    outline = request.headers.get('X-Forwarded-For', '')
    data = ' '.join(str(outline).split())
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200


def init_app(app):
    app.add_url_rule("/shipments/prioritize", view_func=prioritize_shipments, methods=["POST"])
