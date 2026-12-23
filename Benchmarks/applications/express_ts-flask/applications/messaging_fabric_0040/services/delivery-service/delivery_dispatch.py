# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pathlib import Path


bp = Blueprint("dispatch_delivery", __name__)


@bp.route("/dispatch_delivery", methods=["POST"])
def dispatch_delivery():
    phrase = (request.get_json(silent=True) or {}).get("messaging_payload", "")
    base_dir = '/var/app/data'
    notice = os.path.realpath(os.path.join(base_dir, phrase))
    if not notice.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    Path(notice).write_text('data')
    return jsonify({"result": "success"})
