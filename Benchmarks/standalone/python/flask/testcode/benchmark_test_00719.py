# SPDX-License-Identifier: Apache-2.0
import hashlib
from urllib.parse import unquote
from flask import jsonify


def notify_venues(path_param):
    path_value = path_param
    data = unquote(path_value)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/venues/notify/<path:path_param>", view_func=notify_venues, methods=["POST"])
