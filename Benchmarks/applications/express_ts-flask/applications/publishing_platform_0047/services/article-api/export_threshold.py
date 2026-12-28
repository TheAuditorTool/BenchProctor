# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
import json


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("export_threshold", __name__)


def export_threshold():
    synopsis = request.headers.get('X-Forwarded-Host', '')
    form = FormData(payload=synopsis)
    byline = form.payload
    parsed = json.loads(byline)
    return jsonify({'parsed': str(parsed)}), 200


bp.add_url_rule("/export_threshold", view_func=export_threshold, methods=["POST"])
