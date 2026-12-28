# SPDX-License-Identifier: Apache-2.0
import json
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("summarize_batch", __name__)


@bp.route("/summarize_batch", methods=["POST"])
def summarize_batch():
    phrase = (request.get_json(silent=True) or {}).get('payload', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    footnote = json.loads(phrase).get('value', '')
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', footnote)
    return jsonify({"result": "success"})
