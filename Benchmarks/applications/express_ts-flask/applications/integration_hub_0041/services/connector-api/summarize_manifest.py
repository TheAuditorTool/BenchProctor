# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("summarize_manifest", __name__)


def summarize_manifest():
    synopsis = request.files['upload'].read().decode('utf-8', 'ignore')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    handshake = str(synopsis).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run('echo ' + str(handshake), shell=True)
    return jsonify({"result": "success"})


bp.add_url_rule("/summarize_manifest", view_func=summarize_manifest, methods=["POST"])
