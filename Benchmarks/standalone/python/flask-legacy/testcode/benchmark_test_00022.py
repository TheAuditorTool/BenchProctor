# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify


def rate_positions():
    upload_name = request.files['upload'].filename
    data = str(upload_name).replace('\x00', '')
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200


def init_app(app):
    app.add_url_rule("/positions/rate", view_func=rate_positions, methods=["POST"])
