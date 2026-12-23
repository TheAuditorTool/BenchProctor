# SPDX-License-Identifier: Apache-2.0
import numpy as np
from dataclasses import dataclass
from flask import request, jsonify
import jsonschema


@dataclass
class VolumePiece:
    payload: str
    content_type: str = 'text/plain'

def submit_ratings():
    fragment = request.headers.get('X-Forwarded-For', '')
    posting_strip = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(posting_strip)
    fragment = posting_strip['value']
    block = VolumePiece(payload=fragment)
    data = block.payload
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return jsonify({'total_cents': int(total_cents)}), 200
