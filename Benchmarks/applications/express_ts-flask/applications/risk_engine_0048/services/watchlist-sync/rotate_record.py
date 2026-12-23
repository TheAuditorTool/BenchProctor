# SPDX-License-Identifier: Apache-2.0
import json
import subprocess
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("rotate_record", __name__)


@bp.post("/rotate_record")
def rotate_record():
    memo = (request.get_json(silent=True) or {}).get('payload', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    verdict = json.loads(memo).get('value', '')
    subprocess.Popen(['ls', '-l', '--', verdict], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})
