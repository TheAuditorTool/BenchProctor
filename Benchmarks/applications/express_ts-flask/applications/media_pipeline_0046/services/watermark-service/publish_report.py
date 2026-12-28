# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import subprocess
from pydantic import create_model


bp = Blueprint("publish_report", __name__)


def publish_report():
    remark = request.files['upload'].read().decode('utf-8', 'ignore')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    strip_value = lambda v: v.strip()
    montage = strip_value(remark)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", montage):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run(['sh'], input='ls -l -- ' + str(montage), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.post("/publish_report")(publish_report)
