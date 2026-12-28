# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("notify_bids", __name__)


@bp.post("/notify", endpoint="bids_notify")
def notify_bids():
    card = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': card}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    card = _request_doc['value']
    summary_line = {'value': card}
    data = summary_line.get('value', '')
    snapshot = {'config.json', 'index.html', 'readme.md'}
    if data not in snapshot:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + data
    os.unlink(checked_path)
    return jsonify({"result": "success"})
