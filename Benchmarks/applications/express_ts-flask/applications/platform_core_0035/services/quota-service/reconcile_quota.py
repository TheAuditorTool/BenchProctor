# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import json
from pydantic import create_model


bp = Blueprint("reconcile_quota", __name__)


def reconcile_quota():
    subject = request.headers.get('X-Custom-Header', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    try:
        persona = json.loads(subject).get('value', subject)
    except (json.JSONDecodeError, AttributeError):
        persona = subject
    allowed = {'config.json', 'index.html', 'readme.md'}
    if persona not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    handshake = '/var/app/data/' + persona
    os.unlink(handshake)
    return jsonify({"result": "success"})


bp.add_url_rule("/reconcile_quota", view_func=reconcile_quota, methods=["POST"])
