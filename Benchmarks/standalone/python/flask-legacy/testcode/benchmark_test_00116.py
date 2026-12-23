# SPDX-License-Identifier: Apache-2.0
import hmac
import os
from flask import jsonify


def cancel_departments(path_param):
    section = path_param
    data = f'{section!s}'
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), 'sha256').hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/departments/cancel/<path:path_param>", view_func=cancel_departments, methods=["POST"])
