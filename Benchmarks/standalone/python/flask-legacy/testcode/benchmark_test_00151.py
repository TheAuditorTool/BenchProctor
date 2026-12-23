# SPDX-License-Identifier: Apache-2.0
import os
from flask import send_file
from flask import request, jsonify
from flask import session
import io
import jsonschema
from app_runtime import db


def assign_periods():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    draft = io.StringIO()
    draft.write(str(nested_value))
    data = draft.getvalue()
    requested = request.args.get('audience', 'team')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('audience=' + str(requested),))
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')


def init_app(app):
    app.add_url_rule("/periods/assign", view_func=assign_periods, methods=["POST"])
