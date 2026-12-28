# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import jsonschema
from app_runtime import db


def estimate_units():
    column = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    data = ' '.join(str(column).split())
    requested = request.args.get('duplicate_of', '')
    if requested:
        part_line = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if part_line is None or part_line['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        session['duplicate_of'] = requested
    part_line = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(part_line) if part_line else None}), 200


def init_app(app):
    app.add_url_rule("/units/estimate", view_func=estimate_units, methods=["POST"])
