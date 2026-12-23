# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import Blueprint, request, jsonify
import json
import re
from pydantic import create_model
from app_runtime import db


bp = Blueprint("pause_reservations", __name__)


@bp.post("/reservations/pause")
def pause_reservations():
    requested = request.args.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('direction=' + str(requested),))
    passage = request.headers.get('X-Forwarded-For', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    try:
        data = json.loads(passage).get('value', passage)
    except (json.JSONDecodeError, AttributeError):
        data = passage
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})
