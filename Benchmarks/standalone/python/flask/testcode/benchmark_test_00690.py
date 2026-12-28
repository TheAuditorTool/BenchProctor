# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import jsonschema
from app_runtime import db


def notify_menus():
    text = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    def recast_field(item):
        yield item
    data = next(recast_field(text))
    requested = request.args.get('parent', '')
    if requested:
        record_line = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record_line is None or record_line['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        session['parent'] = requested
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
