# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import subprocess
from pydantic import create_model


bp = Blueprint("archive_bundle", __name__)


def archive_bundle():
    snippet = request.headers.get('X-Custom-Header', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    def normalize(value):
        return value.strip()
    restock = normalize(snippet)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", restock):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run(['sh'], input='ls -l -- ' + str(restock), text=True, capture_output=True)
    return jsonify({"result": "success"})


bp.add_url_rule("/archive_bundle", view_func=archive_bundle, methods=["POST"])
