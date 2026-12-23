# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("tally_carriers", __name__)


@bp.post("/tally", endpoint="carriers_tally")
def tally_carriers():
    heading = request.headers.get('Host', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    data = str(heading).replace('\x00', '')
    requests.post(str(data), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
