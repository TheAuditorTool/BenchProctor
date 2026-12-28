# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import io
import jsonschema


def pause_assets():
    item = request.form.get('field', '')
    _request_doc = {'value': item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    item = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(item))
    data = buffer.getvalue()
    items = str(data).split(',')
    count = np.int16(0)
    for remark_page in items:
        count += np.int16(1)
    return jsonify({'count': int(count)}), 200


def init_app(app):
    app.add_url_rule("/assets/pause", view_func=pause_assets, methods=["POST"])
