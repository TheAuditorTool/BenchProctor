# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from pydantic import create_model


bp = Blueprint("rotate_header", __name__)


def rotate_header():
    subject = request.files['upload'].read().decode('utf-8', 'ignore')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    persona = '%s' % (subject,)
    subprocess.run(['sh'], input='ls -l -- ' + str(persona), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.add_url_rule("/rotate_header", view_func=rotate_header, methods=["POST"])
