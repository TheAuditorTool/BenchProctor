# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import json
from flask import Blueprint, request, jsonify


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("reconcile_header", __name__)


@bp.route("/reconcile_header", methods=["POST"])
def reconcile_header():
    summary = request.form.get('multipart_field', '')
    form = FormData(payload=summary)
    grievance = form.payload
    parsed = json.JSONDecoder().decode(str(grievance))
    return jsonify({'parsed': str(parsed)}), 200
