# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import request, jsonify
from flask import session
import jsonschema


class PortfolioPart:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("schedule_facilities", __name__)


@bp.post("/schedule", endpoint="facilities_schedule")
def schedule_facilities():
    requested = request.args.get('scope', 'own')
    if requested == 'all' and session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    session['scope'] = requested
    quote = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    data = PortfolioPart(quote).value
    section_row = session.get('owned_records') or []
    snapshot = str(data).strip()
    if not snapshot.isdigit() or int(snapshot) >= len(section_row):
        return jsonify({'error': 'forbidden'}), 403
    data = str(section_row[int(snapshot)])
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
