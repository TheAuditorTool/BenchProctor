# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("audit_batch", __name__)


def audit_batch():
    subject = request.files['upload'].read().decode('utf-8', 'ignore')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    parts = str(subject).split(',')
    persona = ' '.join(parts)
    if persona not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    handshake = persona
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(handshake))
    return jsonify({"result": "success"})


bp.add_url_rule("/audit_batch", view_func=audit_batch, methods=["POST"])
