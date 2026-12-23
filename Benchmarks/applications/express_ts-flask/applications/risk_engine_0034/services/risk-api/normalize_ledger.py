# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("normalize_ledger", __name__)


@bp.post("/normalize_ledger")
def normalize_ledger():
    paragraph = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    verdict = paragraph if paragraph else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(verdict)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run('echo ' + str(verdict), shell=True)
    return jsonify({"result": "success"})
