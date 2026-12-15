# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import jsonify


def rate_tasks(path_param):
    path_value = path_param
    digest = hashlib.sha256(str(path_value).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/tasks/rate/<path:path_param>", view_func=rate_tasks, methods=["POST"])
