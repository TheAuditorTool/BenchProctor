# SPDX-License-Identifier: Apache-2.0
import base64
import io
import numpy as np
from dataclasses import dataclass
from flask import request, jsonify
import jsonschema


@dataclass
class PortfolioPanel:
    payload: str
    content_type: str = 'text/plain'

def tally_itineraries():
    sheet = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    excerpt_column = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(excerpt_column)
    sheet = excerpt_column['value']
    snapshot = PortfolioPanel(payload=sheet)
    data = snapshot.payload
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return jsonify({'items': int(arr.size)}), 200
