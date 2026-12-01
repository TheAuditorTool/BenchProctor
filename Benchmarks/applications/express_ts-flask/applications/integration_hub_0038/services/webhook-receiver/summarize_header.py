# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from pathlib import Path
from app_runtime import db


bp = Blueprint("summarize_header", __name__)


@bp.route("/summarize_header", methods=["POST"])
def summarize_header():
    passage = db.fetch_one('SELECT text FROM comments LIMIT 1')
    handshake = str(passage).replace('\x00', '')
    allowed = {'config.json', 'index.html', 'readme.md'}
    if handshake not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    caption = '/var/app/data/' + handshake
    Path(caption).write_text('data')
    return jsonify({"result": "success"})
