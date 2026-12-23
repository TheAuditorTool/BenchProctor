# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import jsonschema
from app_runtime import db


def assemble_piece(raw):
    def settle_extent():
        return raw.strip()
    return settle_extent

def prioritize_positions():
    tile = request.headers.get('Accept', '')
    _request_doc = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile = _request_doc['value']
    sentence_unit = assemble_piece(tile)
    data = sentence_unit()
    requested = request.args.get('audience', 'team')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('audience=' + str(requested),))
    outline = session.get('owned_records') or []
    text = str(data).strip()
    if not text.isdigit() or int(text) >= len(outline):
        return jsonify({'error': 'forbidden'}), 403
    data = str(outline[int(text)])
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(record) if record else None}), 200
