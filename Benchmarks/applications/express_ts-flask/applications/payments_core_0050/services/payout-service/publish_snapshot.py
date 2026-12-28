# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("publish_snapshot", __name__)


def publish_snapshot():
    wording = request.headers.get('X-Custom-Header', '')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    options = {'value': '', 'mode': 'plain'} | {'value': wording}
    ledger = options['value']
    allowed = {'config.json', 'index.html', 'readme.md'}
    if ledger not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    disbursement = '/var/app/data/' + ledger
    os.replace('/var/app/uploads/incoming.tmp', disbursement)
    return jsonify({"result": "success"})


bp.add_url_rule("/publish_snapshot", view_func=publish_snapshot, methods=["POST"])
