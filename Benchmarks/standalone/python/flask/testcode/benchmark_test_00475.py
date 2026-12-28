# SPDX-License-Identifier: Apache-2.0
from flask import flash
import re
from flask import request, jsonify


def batch_vehicles():
    text = request.headers.get('Accept', '')
    data = '%s' % str(text)
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200


def init_app(app):
    app.add_url_rule("/vehicles/batch", view_func=batch_vehicles, methods=["POST"])
