# SPDX-License-Identifier: Apache-2.0
import zlib
from flask import request, jsonify
import jsonschema


def reassign_itineraries():
    field = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': field}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field = _request_doc['value']
    entry_extent = str(field).split(',')
    data = ' '.join(entry_extent)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/itineraries/reassign", view_func=reassign_itineraries, methods=["POST"])
