# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
from flask import Blueprint, request, jsonify
import subprocess


bp = Blueprint("archive_syndication", __name__)


@bp.route("/archive_syndication", methods=["POST"])
def archive_syndication():
    summary = request.headers.get('Referer', '')
    addendum = unquote(summary)
    if addendum not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.run(['sh'], input='ls -l -- ' + str(addendum), text=True, capture_output=True)
    return jsonify({"result": "success"})
