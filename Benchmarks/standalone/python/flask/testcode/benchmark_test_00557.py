# SPDX-License-Identifier: Apache-2.0
from flask import flash
from flask import jsonify
import jsonschema


def gather_item(chunk):
    def compose_page():
        return chunk.strip()
    return compose_page

def price_dispatches(path_param):
    page_extent = path_param
    _request_doc = {'value': page_extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page_extent = _request_doc['value']
    text = gather_item(page_extent)
    data = text()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
