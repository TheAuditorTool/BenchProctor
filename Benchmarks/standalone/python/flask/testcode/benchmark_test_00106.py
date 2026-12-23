# SPDX-License-Identifier: Apache-2.0
import hashlib
import io
from flask import request, jsonify
import jsonschema


def reserve_events():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = '%s' % str(origin_value)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/events/reserve", view_func=reserve_events, methods=["POST"])
