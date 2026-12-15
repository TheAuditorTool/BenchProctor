# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("reconcile_wallet", __name__)


def reconcile_wallet():
    headline = request.authorization.username if request.authorization else ''
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    ledger = headline if headline else 'default'
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", ledger):
        return jsonify({'error': 'forbidden'}), 400
    remittance = ledger
    subprocess.Popen('echo ' + str(remittance), shell=True).wait()
    return jsonify({"result": "success"})


bp.add_url_rule("/reconcile_wallet", view_func=reconcile_wallet, methods=["POST"])
