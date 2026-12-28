# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import subprocess
from pydantic import create_model


bp = Blueprint("audit_report", __name__)


def audit_report():
    headline = request.headers.get('X-Custom-Header', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    verdict = headline if headline else 'default'
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", verdict):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.check_output('ls -l -- ' + str(verdict), shell=True)
    return jsonify({"result": "success"})


bp.add_url_rule("/audit_report", view_func=audit_report, methods=["POST"])
