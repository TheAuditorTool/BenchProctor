# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from pathlib import Path
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("schedule_job", __name__)


def schedule_job():
    transcript = (request.get_json(silent=True) or {}).get("platform_payload", "")
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    base = Path('/var/app/data').resolve()
    candidate = (base / transcript).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    handshake = str(candidate)
    return send_file(handshake)


bp.post("/schedule_job")(schedule_job)
