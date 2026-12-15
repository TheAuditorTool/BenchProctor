# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema
from app_runtime import db


def submit_proposals():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    data = str(nested_value)[:1048576]
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
