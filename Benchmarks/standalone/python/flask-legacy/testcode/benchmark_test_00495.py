# SPDX-License-Identifier: Apache-2.0
import io
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model


def estimate_vehicles():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = json_value if json_value else 'default'
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()), forbid_dtd=True)
    return jsonify({'root': doc.getroot().tag}), 200


def init_app(app):
    app.add_url_rule("/vehicles/estimate", view_func=estimate_vehicles, methods=["POST"])
