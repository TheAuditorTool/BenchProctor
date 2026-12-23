# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
import re
import subprocess
from pydantic import create_model


bp = Blueprint("audit_summary", __name__)


def audit_summary():
    caption = (request.get_json(silent=True) or {}).get('payload', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    synopsis = json.loads(caption).get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(synopsis)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run(['sh'], input='ls -l -- ' + str(synopsis), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.add_url_rule("/audit_summary", view_func=audit_summary, methods=["POST"])
