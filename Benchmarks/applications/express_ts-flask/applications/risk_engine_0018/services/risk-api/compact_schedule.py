# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import subprocess


bp = Blueprint("compact_schedule", __name__)


@bp.post("/compact_schedule")
def compact_schedule():
    remark = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", remark):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run(['sh'], input='ls -l -- ' + str(remark), text=True, capture_output=True)
    return jsonify({"result": "success"})
