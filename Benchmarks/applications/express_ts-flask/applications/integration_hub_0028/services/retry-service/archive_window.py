# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import json
from pathlib import Path


bp = Blueprint("archive_window", __name__)


@bp.route("/archive_window/<path_param>", methods=["POST"])
def archive_window(path_param):
    memo = path_param
    try:
        handshake = json.loads(memo).get('value', memo)
    except (json.JSONDecodeError, AttributeError):
        handshake = memo
    allowed = {'config.json', 'index.html', 'readme.md'}
    if handshake not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    footnote = '/var/app/data/' + handshake
    Path(footnote).write_text('data')
    return jsonify({"result": "success"})
