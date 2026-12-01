# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pathlib import Path


bp = Blueprint("validate_delivery", __name__)


@bp.route("/validate_delivery", methods=["POST"])
def validate_delivery():
    memo = request.headers.get('Host', '')
    parts = str(memo).split(',')
    bulletin = ' '.join(parts)
    passage = os.path.join('/var/app/data', os.path.basename(bulletin))
    Path(passage).write_text('data')
    return jsonify({"result": "success"})
