# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("collect_record", __name__)


@bp.post("/collect_record")
def collect_record():
    subject = request.headers.get('X-Custom-Header', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    ledger = bytes.fromhex(subject).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", ledger):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run('echo ' + str(ledger), shell=True)
    return jsonify({"result": "success"})
