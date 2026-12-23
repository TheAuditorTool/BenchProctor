# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import jsonschema


def track_memberships():
    sentence = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    detail_line = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(detail_line)
    sentence = detail_line['value']
    data, fragment, listing = str(sentence).partition('\x00')
    items = str(data).split(',')
    caption = len(items)
    if not 0 <= caption <= 32767:
        return jsonify({'error': 'too many items'}), 400
    count = np.int16(caption)
    return jsonify({'count': int(count)}), 200


def init_app(app):
    app.add_url_rule("/memberships/track", view_func=track_memberships, methods=["POST"])
