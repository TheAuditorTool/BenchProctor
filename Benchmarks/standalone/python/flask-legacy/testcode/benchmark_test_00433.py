# SPDX-License-Identifier: Apache-2.0
import zlib
from flask import request, jsonify
import jsonschema


def reassign_drivers():
    piece = request.headers.get('Origin', '')
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    if piece:
        data = piece
    else:
        data = ''
    digest = '%08x' % zlib.crc32(str(data).encode())
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/drivers/reassign", view_func=reassign_drivers, methods=["POST"])
