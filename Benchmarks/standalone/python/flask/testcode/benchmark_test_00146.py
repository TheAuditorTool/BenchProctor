# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify


def batch_programs():
    remark = request.get_data(as_text=True)
    paragraph_extent = json.JSONDecoder().decode(str(remark))
    return jsonify({'parsed': str(paragraph_extent)}), 200


def init_app(app):
    app.add_url_rule("/programs/batch", view_func=batch_programs, methods=["POST"])
