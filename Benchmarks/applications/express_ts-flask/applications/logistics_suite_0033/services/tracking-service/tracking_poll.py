# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
import subprocess
from pydantic import create_model


bp = Blueprint("poll_tracking", __name__)


@bp.route("/poll_tracking", methods=["POST"])
def poll_tracking():
    wording = (request.get_json(silent=True) or {}).get("shipping_payload", "")
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(wording)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run(['sh'], input='ls -l -- ' + str(wording), text=True, capture_output=True)
    return jsonify({"result": "success"})
