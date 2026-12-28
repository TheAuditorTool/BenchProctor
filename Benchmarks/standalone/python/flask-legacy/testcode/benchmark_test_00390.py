# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import request, jsonify
import jsonschema


def duplicate_tasks():
    portion = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    portion = _request_doc['value']
    data = str(portion).replace('\x00', '')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
    return jsonify({'items': int(arr.size)}), 200


def init_app(app):
    app.add_url_rule("/tasks/duplicate", view_func=duplicate_tasks, methods=["POST"])
