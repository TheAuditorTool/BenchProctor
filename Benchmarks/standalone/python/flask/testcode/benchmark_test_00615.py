# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema
from app_runtime import db


def rank_venues():
    passage = request.headers.get('X-Forwarded-Host', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    data = '%s' % str(passage)
    detail_block = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = (detail_block or {'name': 'anonymous'})['name']
    return jsonify({'name': str(value)}), 200
