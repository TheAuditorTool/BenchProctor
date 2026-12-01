# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("merge_ledger", __name__)


@bp.route("/merge_ledger", methods=["POST"])
def merge_ledger():
    caption = request.headers.get('User-Agent', '')
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    remittance = ','.join(parts)
    if remittance not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    dunning = remittance
    subprocess.Popen('echo ' + str(dunning), shell=True).wait()
    return jsonify({"result": "success"})
