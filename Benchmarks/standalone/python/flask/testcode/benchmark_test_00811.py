# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request, jsonify
import jsonschema


def batch_bookings():
    passage = request.headers.get('Host', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    data, section_row, remark = str(passage).partition('\x00')
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(slot) <= 32 for slot in data):
        return jsonify({'error': 'invalid redirect'}), 400
    return Response(status=302, headers={'Location': str(data)})


def init_app(app):
    app.add_url_rule("/bookings/batch", view_func=batch_bookings, methods=["POST"])
