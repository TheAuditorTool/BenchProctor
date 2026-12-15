# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema
from app_runtime import db


bp = Blueprint("create_prices", __name__)


@bp.post("/prices/create")
def create_prices():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    data, _sep, _rest = str(nested_value).partition('\x00')
    record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != session.get('user'):
        return jsonify({'error': 'forbidden'}), 403
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
