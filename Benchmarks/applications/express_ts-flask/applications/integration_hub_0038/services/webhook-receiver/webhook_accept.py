# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pathlib import Path


bp = Blueprint("accept_webhook", __name__)


@bp.route("/accept_webhook", methods=["POST"])
def accept_webhook():
    excerpt = (request.get_json(silent=True) or {}).get("integrations_payload", "")
    allowed = {'config.json', 'index.html', 'readme.md'}
    if excerpt not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    caption = '/var/app/data/' + excerpt
    Path(caption).write_text('data')
    return jsonify({"result": "success"})
