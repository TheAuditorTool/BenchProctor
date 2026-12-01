# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import json
from flask import Blueprint, request, jsonify


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("render_carrier", __name__)


@bp.route("/render_carrier", methods=["POST"])
def render_carrier():
    preface = request.headers.get('X-Custom-Header', '')
    form = FormData(payload=preface)
    parcel = form.payload
    parsed = json.JSONDecoder().decode(str(parcel))
    return jsonify({'parsed': str(parsed)}), 200
