# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
from flask import session
import jsonschema
from app_runtime import db


def assemble_piece(raw):
    def tidy_card():
        return raw.strip()
    return tidy_card

class ReassignCourses(MethodView):
    def post(self):
        text = request.headers.get('Accept', '')
        _request_doc = {'value': text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        text = _request_doc['value']
        quote_part = assemble_piece(text)
        data = quote_part()
        requested = request.args.get('audience', 'team')
        if requested == 'all' and session.get('role') != 'admin':
            return jsonify({'error': 'forbidden'}), 403
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('audience=' + str(requested),))
        record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
        return jsonify({'record': dict(record) if record else None}), 200
