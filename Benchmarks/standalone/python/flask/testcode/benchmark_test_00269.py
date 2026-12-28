# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import jsonschema
from app_runtime import db


def activate_clinics():
    text = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    data = ' '.join(str(text).split())
    requested = request.args.get('duplicate_of', '')
    if requested:
        cell_panel = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if cell_panel is None or cell_panel['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        session['duplicate_of'] = requested
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    cell_panel = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return jsonify({'record': dict(cell_panel) if cell_panel else None}), 200


def init_app(app):
    app.add_url_rule("/clinics/activate", view_func=activate_clinics, methods=["POST"])
