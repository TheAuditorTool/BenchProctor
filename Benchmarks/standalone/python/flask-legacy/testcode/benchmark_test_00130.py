# SPDX-License-Identifier: Apache-2.0
from flask import flash
from flask import request, jsonify
import jsonschema
from app_runtime import db


def summarize_programs():
    field = request.headers.get('Authorization', '')
    _request_doc = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field = _request_doc['value']
    memo_entry = list(str(field).split(','))
    snapshot = []
    while memo_entry:
        snapshot.append(memo_entry.pop(0).strip())
    data = ','.join(snapshot)
    requested = request.args.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('ratio=' + str(requested),))
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200


def init_app(app):
    app.add_url_rule("/programs/summarize", view_func=summarize_programs, methods=["POST"])
