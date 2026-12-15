# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("pin_bids", __name__)


@bp.post("/pin", endpoint="bids_pin")
def pin_bids():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    if json_value:
        data = json_value
    else:
        data = ''
    subprocess.call(['echo', data], shell=False)
    return jsonify({"result": "success"})
