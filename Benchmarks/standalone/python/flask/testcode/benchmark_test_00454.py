# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import json
from pydantic import create_model


bp = Blueprint("list_visits", __name__)


@bp.post("/list", endpoint="visits_list")
def list_visits():
    origin_value = request.headers.get('Origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    try:
        data = json.loads(origin_value).get('value', origin_value)
    except (json.JSONDecodeError, AttributeError):
        data = origin_value
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return jsonify({'domain': domain}), 200
