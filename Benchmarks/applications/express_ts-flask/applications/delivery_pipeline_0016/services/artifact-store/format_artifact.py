# SPDX-License-Identifier: Apache-2.0
import httpx
from flask import Blueprint, request, jsonify


def trim_value(value):
    return value.strip() if isinstance(value, str) else str(value)

bp = Blueprint("format_artifact", __name__)


@bp.post("/format_artifact")
def format_artifact():
    synopsis = request.form.get('multipart_field', '')
    summary = trim_value(synopsis)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    summary = destinations.get(str(summary), 'https://status.pycdn.io/health')
    httpx.request('GET', str(summary), follow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
