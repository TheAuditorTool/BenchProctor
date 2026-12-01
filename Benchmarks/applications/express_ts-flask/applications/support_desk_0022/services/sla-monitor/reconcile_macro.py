# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("reconcile_macro", __name__)


@bp.route("/reconcile_macro", methods=["POST"])
def reconcile_macro():
    snippet = request.headers.get('Origin', '')
    kind = 'json' if str(snippet).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            grievance = str(snippet).strip()
        case _:
            grievance = str(snippet)
    if not re.fullmatch("^(asc|desc|name|created)$", str(grievance)):
        return jsonify({'error': 'forbidden'}), 400
    inquiry = grievance
    os.unlink('/var/app/data/' + str(inquiry))
    return jsonify({"result": "success"})
