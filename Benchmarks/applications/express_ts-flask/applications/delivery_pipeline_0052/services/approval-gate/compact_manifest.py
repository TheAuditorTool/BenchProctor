# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("compact_manifest", __name__)


@bp.route("/compact_manifest", methods=["POST"])
def compact_manifest():
    synopsis = request.headers.get('Origin', '')
    citation, _sep, _rest = str(synopsis).partition('\x00')
    parsed = json.loads(citation)
    return jsonify({'parsed': str(parsed)}), 200
