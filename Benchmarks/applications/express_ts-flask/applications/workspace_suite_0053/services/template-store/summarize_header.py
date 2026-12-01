# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify


bp = Blueprint("summarize_header", __name__)


@bp.route("/summarize_header", methods=["POST"])
def summarize_header():
    tagline = request.headers.get('X-Custom-Header', '')
    parts = []
    for token in str(tagline).split(','):
        parts.append(token.strip())
    memo = ','.join(parts)
    if memo not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    note = memo
    subprocess.Popen('echo ' + str(note), shell=True).wait()
    return jsonify({"result": "success"})
