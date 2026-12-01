# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("reconcile_receipt", __name__)


@bp.route("/reconcile_receipt", methods=["POST"])
def reconcile_receipt():
    tagline = request.headers.get('X-Custom-Header', '')
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, tagline))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    disbursement = full_path
    os.unlink(disbursement)
    return jsonify({"result": "success"})
