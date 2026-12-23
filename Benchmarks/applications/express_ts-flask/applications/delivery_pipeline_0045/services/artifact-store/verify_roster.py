# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("verify_roster", __name__)


def verify_roster():
    paragraph = request.cookies.get('session_token', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    tagline = [item for item in [paragraph, None] if item is not None][0]
    allowed = {'config.json', 'index.html', 'readme.md'}
    if tagline not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    wording = '/var/app/data/' + tagline
    os.unlink(wording)
    return jsonify({"result": "success"})


bp.add_url_rule("/verify_roster", view_func=verify_roster, methods=["POST"])
