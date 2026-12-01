# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("build_snapshot", __name__)


@bp.route("/build_snapshot", methods=["POST"])
def build_snapshot():
    excerpt = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    parts = str(excerpt).split(',')
    handshake = ' '.join(parts)
    os.unlink('/var/app/data/' + str(handshake))
    return jsonify({"result": "success"})
