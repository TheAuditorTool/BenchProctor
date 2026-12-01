# SPDX-License-Identifier: Apache-2.0
import base64
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("summarize_receipt", __name__)


@bp.route("/summarize_receipt", methods=["POST"])
def summarize_receipt():
    preface = request.cookies.get('session_token', '')
    parcel = base64.b64decode(preface).decode('utf-8', 'ignore')
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, parcel))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    consignment = full_path
    with open(consignment, 'r') as fh:
        content = fh.read()
    return content
