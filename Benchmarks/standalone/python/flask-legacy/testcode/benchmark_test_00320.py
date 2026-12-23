# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema
from app_runtime import db


bp = Blueprint("restore_guests", __name__)


@bp.post("/guests/restore")
def restore_guests():
    block = request.headers.get('Accept', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    data = f'{block!s}'
    requested = request.args.get('visibility', 'own')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('visibility=' + str(requested),))
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200
