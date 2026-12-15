# SPDX-License-Identifier: Apache-2.0
import os
from pathlib import Path
from flask import Blueprint, request, jsonify
import json
from pydantic import create_model


bp = Blueprint("render_report", __name__)


@bp.post("/render_report")
def render_report():
    synopsis = (request.get_json(silent=True) or {}).get('payload', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    try:
        handshake = json.loads(synopsis).get('value', synopsis)
    except (json.JSONDecodeError, AttributeError):
        handshake = synopsis
    base = Path('/var/app/data').resolve()
    candidate = (base / handshake).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    note = str(candidate)
    os.replace('/var/app/uploads/incoming.tmp', note)
    return jsonify({"result": "success"})
