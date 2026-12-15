# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("submit_drivers", __name__)


@bp.post("/drivers/submit")
def submit_drivers():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    data = '{}'.format(forwarded_ip)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    processed = _coerced
    subprocess.run([sys.executable, '-c', str(processed)], timeout=5, check=False)
    return jsonify({"result": "success"})
