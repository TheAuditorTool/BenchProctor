# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("export_report", __name__)


def export_report():
    passage = (request.get_json(silent=True) or {}).get('payload', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    parts = str(passage).split(',')
    rendition = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", rendition):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run('echo ' + str(rendition), shell=True)
    return jsonify({"result": "success"})


bp.post("/export_report")(export_report)
