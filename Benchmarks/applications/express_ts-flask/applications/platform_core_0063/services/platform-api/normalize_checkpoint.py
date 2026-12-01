# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pathlib import Path


bp = Blueprint("normalize_checkpoint", __name__)


@bp.route("/normalize_checkpoint", methods=["POST"])
def normalize_checkpoint():
    subtitle = request.headers.get('Authorization', '')
    kind = 'json' if str(subtitle).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            persona = str(subtitle).strip()
        case _:
            persona = str(subtitle)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if persona not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    handshake = '/var/app/data/' + persona
    Path(handshake).write_text('data')
    return jsonify({"result": "success"})
