# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reconcile_header", __name__)


@bp.post("/reconcile_header")
def reconcile_header():
    headline = request.headers.get('X-Custom-Header', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    disbursement, _sep, _rest = str(headline).partition('\x00')
    subprocess.Popen(['ls', '-l', '--', disbursement], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})
