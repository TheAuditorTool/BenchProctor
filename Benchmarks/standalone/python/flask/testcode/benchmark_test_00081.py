# SPDX-License-Identifier: Apache-2.0
from flask import flash
import re
from flask import request, jsonify
import jsonschema


def archive_drivers():
    ua_value = request.headers.get('User-Agent', '')
    _request_doc = {'value': ua_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    ua_value = _request_doc['value']
    data = '%s' % (ua_value,)
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    flash(str(processed), 'notice')
    return jsonify({'queued': True}), 200
