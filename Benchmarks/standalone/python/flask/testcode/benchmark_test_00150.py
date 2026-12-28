# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db


bp = Blueprint("detail_leases", __name__)


@bp.post("/detail", endpoint="leases_detail")
def detail_leases():
    element = request.headers.get('Referer', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    data = str(element).replace('\x00', '')
    requested = request.args.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('zoom=' + str(requested),))
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})
