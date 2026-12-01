# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle


bp = Blueprint("build_ledger", __name__)


@bp.route("/build_ledger", methods=["POST"])
def build_ledger():
    transcript = request.headers.get('X-Custom-Header', '')
    pending = list(str(transcript).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    backorder = ','.join(collected)
    pickle.loads(base64.b64decode(backorder))
    return jsonify({"result": "success"})
