# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
import jsonschema
from app_runtime import db


def rank_positions():
    referer_value = request.headers.get('Referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    data = ' '.join(str(referer_value).split())
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != session.get('user'):
        return jsonify({'error': 'forbidden'}), 403
    return jsonify({'record': dict(record) if record else None}), 200


def init_app(app):
    app.add_url_rule("/positions/rank", view_func=rank_positions, methods=["POST"])
