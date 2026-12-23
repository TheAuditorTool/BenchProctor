# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, abort
from flask import redirect
from flask import request, jsonify


bp = Blueprint("reassign_proposals", __name__)


@bp.post("/reassign", endpoint="proposals_reassign")
def reassign_proposals():
    cell = request.args.get('id', '')
    if cell:
        data = cell
    else:
        data = ''
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(remark_page) <= 32 for remark_page in data):
        return jsonify({'error': 'invalid redirect'}), 400
    abort(redirect(str(data)))
