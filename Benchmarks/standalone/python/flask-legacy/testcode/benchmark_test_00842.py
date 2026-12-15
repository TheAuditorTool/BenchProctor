# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from pydantic import create_model


bp = Blueprint("pin_courses", __name__)


@bp.post("/pin", endpoint="courses_pin")
def pin_courses():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    parts = []
    for token in str(upload_text).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    subprocess.call(['echo', data], shell=False)
    return jsonify({"result": "success"})
