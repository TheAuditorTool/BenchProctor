# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("compact_config", __name__)


@bp.route("/compact_config", methods=["POST"])
def compact_config():
    summary = request.headers.get('Accept', '')
    pending = list(str(summary).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    addendum = ','.join(collected)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(addendum))
    return jsonify({"result": "success"})
