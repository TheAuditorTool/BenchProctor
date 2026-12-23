# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import jsonschema
from app_runtime import db


def create_assets():
    subject = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    requested = request.args.get('visibility', 'own')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('visibility=' + str(requested),))
    ids = [item.strip() for item in str(subject).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
