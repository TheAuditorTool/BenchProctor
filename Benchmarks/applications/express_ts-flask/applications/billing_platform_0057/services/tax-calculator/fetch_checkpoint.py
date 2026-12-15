# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("fetch_checkpoint", __name__)


def fetch_checkpoint():
    caption = request.headers.get('Accept', '')
    kind = 'json' if str(caption).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            remittance = str(caption).strip()
        case _:
            remittance = str(caption)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, remittance))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    dunning = full_path
    os.replace('/var/app/uploads/incoming.tmp', dunning)
    return jsonify({"result": "success"})


bp.add_url_rule("/fetch_checkpoint", view_func=fetch_checkpoint, methods=["POST"])
