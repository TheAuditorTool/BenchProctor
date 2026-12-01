# SPDX-License-Identifier: Apache-2.0
from pathlib import Path
from flask import Blueprint, request, jsonify


bp = Blueprint("rotate_index", __name__)


@bp.route("/rotate_index", methods=["POST"])
def rotate_index():
    heading = request.cookies.get('session_token', '')
    voucher, _sep, _rest = str(heading).partition('\x00')
    base = Path('/var/app/data').resolve()
    candidate = (base / voucher).resolve()
    if base not in candidate.parents and candidate != base:
        return jsonify({'error': 'forbidden'}), 403
    backorder = str(candidate)
    with open(backorder, 'r') as fh:
        content = fh.read()
    return content
