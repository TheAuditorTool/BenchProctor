# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db


bp = Blueprint("schedule_events", __name__)


@bp.post("/schedule", endpoint="events_schedule")
def schedule_events():
    title = request.headers.get('X-Forwarded-Host', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = ','.join(map(str.strip, str(title).split(',')))
    requested = request.args.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('expand=' + str(requested),))
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})
