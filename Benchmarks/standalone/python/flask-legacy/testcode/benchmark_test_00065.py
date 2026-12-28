# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
from flask import request, jsonify
import json
from pydantic import create_model


def summarize_tours():
    part_unit = request.form.get('field', '')
    part_unit = create_model('_RequestModel', value=(str | None, None))(value=part_unit).value
    data = unquote(part_unit)
    snapshot_row = json.loads(data)
    return jsonify({'parsed': str(snapshot_row)}), 200


def init_app(app):
    app.add_url_rule("/tours/summarize", view_func=summarize_tours, methods=["POST"])
