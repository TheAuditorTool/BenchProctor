# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


bp = Blueprint("fetch_manifest", __name__)


@bp.route("/fetch_manifest", methods=["POST"])
def fetch_manifest():
    phrase = request.files['upload'].read().decode('utf-8', 'ignore')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    if phrase:
        backorder = phrase
    else:
        backorder = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return jsonify({'error': 'forbidden'}), 400
    restock = backorder
    subprocess.Popen('echo ' + str(restock), shell=True).wait()
    return jsonify({"result": "success"})
