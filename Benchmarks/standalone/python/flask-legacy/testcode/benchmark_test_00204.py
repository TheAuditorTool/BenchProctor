# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("track_departments", __name__)


@bp.post("/departments/track")
def track_departments():
    header_value = request.headers.get('X-Custom-Header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    with httpx.Client(base_url=str(header_value), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return jsonify({"result": "success"})
