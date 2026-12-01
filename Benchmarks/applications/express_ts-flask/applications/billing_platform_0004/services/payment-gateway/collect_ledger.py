# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("collect_ledger", __name__)


@bp.route("/collect_ledger", methods=["POST"])
def collect_ledger():
    citation = request.headers.get('Origin', '')
    remittance = str(citation).replace('\x00', '')
    parsed = json.JSONDecoder().decode(str(remittance))
    return jsonify({'parsed': str(parsed)}), 200
