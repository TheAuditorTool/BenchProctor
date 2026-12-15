# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import jsonify


def suspend_budgets(path_param):
    path_value = path_param
    parts = str(path_value).split(',')
    data = ' '.join(parts)
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/budgets/suspend/<path:path_param>", view_func=suspend_budgets, methods=["POST"])
