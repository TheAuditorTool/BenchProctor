# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("audit_index", __name__)


@bp.route("/audit_index", methods=["POST"])
def audit_index():
    preface = request.form.get('field', '')
    try:
        handshake = json.loads(preface).get('value', preface)
    except (json.JSONDecodeError, AttributeError):
        handshake = preface
    parsed = json.JSONDecoder().decode(str(handshake))
    return jsonify({'parsed': str(parsed)}), 200
