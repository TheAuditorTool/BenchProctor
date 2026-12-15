# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema
from app_runtime import db


def reschedule_donations():
    referer_value = request.headers.get('Referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    match {'value': referer_value}:
        case {'value': data}:
            pass
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return jsonify({'archived': changed.rowcount}), 200
