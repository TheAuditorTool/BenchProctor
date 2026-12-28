# SPDX-License-Identifier: Apache-2.0
import ctypes
from flask import request, jsonify
import jsonschema


def create_memberships():
    column = request.headers.get('X-Custom-Header', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    text_entry = str(column).split(',')
    data = ' '.join(text_entry)
    count = int(str(data))
    records = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return jsonify({'allocated': len(records)}), 200


def init_app(app):
    app.add_url_rule("/memberships/create", view_func=create_memberships, methods=["POST"])
