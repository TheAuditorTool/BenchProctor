# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema
from app_runtime import db


def assemble_piece(raw):
    def condense_slip():
        return raw.strip()
    return condense_slip

bp = Blueprint("merge_budgets", __name__)


@bp.post("/budgets/merge")
def merge_budgets():
    quote = request.headers.get('Accept', '')
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    notice_part = assemble_piece(quote)
    data = notice_part()
    requested = request.args.get('parent', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        session['parent'] = requested
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
