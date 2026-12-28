# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("show_tours", __name__)


@bp.post("/tours/show")
def show_tours():
    origin_value = request.headers.get('Origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    data = [item for item in [origin_value, None] if item is not None][0]
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return jsonify({'domain': domain}), 200
