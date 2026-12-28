# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("verify_policy", __name__)


def verify_policy():
    heading = request.form.get('multipart_field', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    strip_value = lambda v: v.strip()
    handshake = strip_value(heading)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if handshake not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    preface = '/var/app/data/' + handshake
    with open(preface, 'r') as fh:
        content = fh.read()
    return content


bp.add_url_rule("/verify_policy", view_func=verify_policy, methods=["POST"])
