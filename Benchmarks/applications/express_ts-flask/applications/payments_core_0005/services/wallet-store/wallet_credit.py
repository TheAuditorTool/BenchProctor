# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess


bp = Blueprint("credit_wallet", __name__)


def credit_wallet():
    ledger = (request.get_json(silent=True) or {}).get("payments_payload", "")
    subprocess.check_output('ls -l -- ' + str(ledger), shell=True)
    return jsonify({"result": "success"})


bp.post("/credit_wallet")(credit_wallet)
