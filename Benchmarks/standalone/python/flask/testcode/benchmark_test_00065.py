# SPDX-License-Identifier: Apache-2.0
from flask import flash
from flask import request, jsonify


def archive_drivers():
    text = request.headers.get('X-Forwarded-For', '')
    data = ' '.join(str(text).split())
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200


def init_app(app):
    app.add_url_rule("/drivers/archive", view_func=archive_drivers, methods=["POST"])
