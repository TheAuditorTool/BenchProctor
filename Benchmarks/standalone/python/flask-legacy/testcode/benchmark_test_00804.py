# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from flask import request, jsonify
import jsonschema


def activate_jobs():
    quote = (request.get_json(silent=True) or {}).get('payload', '')
    _request_doc = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quote = _request_doc['value']
    data = str(quote).replace('\x00', '')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
