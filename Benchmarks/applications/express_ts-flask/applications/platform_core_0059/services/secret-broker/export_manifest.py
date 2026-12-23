# SPDX-License-Identifier: Apache-2.0
import json
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("export_manifest", __name__)


@bp.post("/export_manifest")
def export_manifest():
    summary = (request.get_json(silent=True) or {}).get('payload', '')
    handshake = json.loads(summary).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", handshake):
        return jsonify({'error': 'forbidden'}), 400
    return '<div>' + str(handshake) + '</div>'
