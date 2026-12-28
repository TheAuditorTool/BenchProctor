# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import jsonschema
from app_runtime import db


def merge_tasks():
    portion = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    def convert_leaf(item):
        yield item
    data = next(convert_leaf(portion))
    requested = request.args.get('parent', '')
    if requested:
        strip_row = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if strip_row is None or strip_row['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        session['parent'] = requested
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return jsonify({'deleted': len(ids)}), 200
