# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import jsonify


def reopen_payments(path_param):
    path_value = path_param
    data = '{}'.format(path_value)
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/payments/reopen/<path:path_param>", view_func=reopen_payments, methods=["POST"])
