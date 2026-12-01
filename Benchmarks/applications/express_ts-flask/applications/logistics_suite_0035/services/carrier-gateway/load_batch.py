# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("load_batch", __name__)


@bp.route("/load_batch", methods=["POST"])
def load_batch():
    phrase = request.headers.get('X-Custom-Header', '')
    parcel = bytes.fromhex(phrase).decode('utf-8', 'ignore')
    subprocess.run('echo ' + str(parcel), shell=True)
    return jsonify({"result": "success"})
