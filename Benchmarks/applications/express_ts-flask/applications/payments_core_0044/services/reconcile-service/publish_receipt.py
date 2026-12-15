# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("publish_receipt", __name__)


@bp.post("/publish_receipt")
def publish_receipt():
    heading = request.files['upload'].read().decode('utf-8', 'ignore')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    ledger, _sep, _rest = str(heading).partition('\x00')
    subprocess.Popen(['ls', '-l', '--', ledger], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})
