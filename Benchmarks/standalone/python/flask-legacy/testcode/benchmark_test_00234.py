# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import Blueprint, request, jsonify


bp = Blueprint("show_segments", __name__)


@bp.post("/segments/show")
def show_segments():
    accept_value = request.headers.get('Accept', '')
    data = '{}'.format(accept_value)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})
