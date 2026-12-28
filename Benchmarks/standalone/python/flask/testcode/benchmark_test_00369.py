# SPDX-License-Identifier: Apache-2.0
import os
from flask import send_file
from flask import request, jsonify
import jsonschema


def confirm_bookings():
    caption = request.headers.get('Referer', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    entry_tile = {'value': caption}
    data = entry_tile.get('value', '')
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
