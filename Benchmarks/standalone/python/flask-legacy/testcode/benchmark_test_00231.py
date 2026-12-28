# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, flash
from flask import request, jsonify
import jsonschema
from app_runtime import db


bp = Blueprint("archive_pickups", __name__)


@bp.post("/archive", endpoint="pickups_archive")
def archive_pickups():
    snapshot = request.headers.get('Authorization', '')
    _request_doc = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snapshot = _request_doc['value']
    segment_card = list(str(snapshot).split(','))
    sample = []
    while segment_card:
        sample.append(segment_card.pop(0).strip())
    data = ','.join(sample)
    requested = request.args.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('ratio=' + str(requested),))
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
