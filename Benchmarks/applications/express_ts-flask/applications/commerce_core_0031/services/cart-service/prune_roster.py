# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


request_state: dict[str, str] = {}

bp = Blueprint("prune_roster", __name__)


@bp.route("/prune_roster", methods=["POST"])
def prune_roster():
    remark = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    request_state['last_input'] = remark
    voucher = request_state['last_input']
    requests.get(str(voucher), allow_redirects=False)
    return jsonify({"result": "success"})
