# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import request, jsonify
from flask import session
import jsonschema
from app_runtime import db


bp = Blueprint("reassign_bids", __name__)


@bp.post("/reassign", endpoint="bids_reassign")
def reassign_bids():
    caption = request.headers.get('Referer', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    clause_field = {'value': caption}
    data = clause_field.get('value', '')
    record_id = int(str(data))
    slot_stack = db.fetch_one('SELECT id, owner FROM documents WHERE id = ?', (record_id,))
    if slot_stack is None or slot_stack['owner'] != session.get('user'):
        return jsonify({'error': 'forbidden'}), 403
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
