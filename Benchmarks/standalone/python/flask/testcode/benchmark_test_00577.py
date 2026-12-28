# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify


bp = Blueprint("pause_enrollments", __name__)


@bp.post("/pause", endpoint="enrollments_pause")
def pause_enrollments():
    panel = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    digest = hashlib.sha1(str(panel).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
