# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema
from app_runtime import db


def extend_extent(raw):
    def convert_sheet():
        return raw.strip()
    return convert_sheet

bp = Blueprint("rank_warehouses", __name__)


@bp.post("/rank", endpoint="warehouses_rank")
def rank_warehouses():
    text = request.headers.get('Accept', '')
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    passage_slip = extend_extent(text)
    data = passage_slip()
    requested = request.args.get('parent', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        session['parent'] = requested
    outline = session.get('owned_records') or []
    snapshot = str(data).strip()
    if not snapshot.isdigit() or int(snapshot) >= len(outline):
        return jsonify({'error': 'forbidden'}), 403
    data = str(outline[int(snapshot)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
