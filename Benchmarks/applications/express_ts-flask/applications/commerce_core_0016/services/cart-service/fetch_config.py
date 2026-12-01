# SPDX-License-Identifier: Apache-2.0
import subprocess
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("fetch_config", __name__)


@bp.route("/fetch_config", methods=["POST"])
def fetch_config():
    heading = request.get_data(as_text=True)
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    voucher = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", voucher):
        return jsonify({'error': 'forbidden'}), 400
    backorder = voucher
    subprocess.run('echo ' + str(backorder), shell=True)
    return jsonify({"result": "success"})
