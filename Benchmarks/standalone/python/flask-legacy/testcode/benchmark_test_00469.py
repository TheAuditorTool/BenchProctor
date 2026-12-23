# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema
from app_runtime import db


bp = Blueprint("update_accounts", __name__)


@bp.post("/update", endpoint="accounts_update")
def update_accounts():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    block = 'json' if str(nested_value).lstrip().startswith('{') else 'text'
    match block:
        case 'json':
            data = str(nested_value).strip()
        case _:
            data = str(nested_value)
    requested = request.args.get('folder', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != session.get('user'):
            return jsonify({'error': 'forbidden'}), 403
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('folder=' + str(requested),))
    outline_unit = session.get('owned_records') or []
    subject = str(data).strip()
    if not subject.isdigit() or int(subject) >= len(outline_unit):
        return jsonify({'error': 'forbidden'}), 403
    data = str(outline_unit[int(subject)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
