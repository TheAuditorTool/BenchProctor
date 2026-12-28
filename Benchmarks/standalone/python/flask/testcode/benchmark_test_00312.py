# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import jsonify


def rate_workorders(path_param):
    panel = path_param
    if panel:
        data = panel
    else:
        data = ''
    digest = hashlib.new('sha256', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/workorders/rate/<path:path_param>", view_func=rate_workorders, methods=["POST"])
