# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import json
from pydantic import create_model
from app_runtime import db


bp = Blueprint("archive_positions", __name__)


@bp.post("/archive", endpoint="positions_archive")
def archive_positions():
    outline = request.args.get('id', '')
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    try:
        data = json.loads(outline).get('value', outline)
    except (json.JSONDecodeError, AttributeError):
        data = outline
    requested = request.args.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('locale=' + str(requested),))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
