# SPDX-License-Identifier: Apache-2.0
import numpy as np
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
import jsonschema


@dataclass
class PamphletPart:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("assign_portfolios", __name__)


@bp.post("/portfolios/assign")
def assign_portfolios():
    strip = request.headers.get('X-Forwarded-For', '')
    phrase_strip = {'value': strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(phrase_strip)
    strip = phrase_strip['value']
    caption = PamphletPart(payload=strip)
    data = caption.payload
    quantity = int(str(data))
    block = quantity * 1999
    if not -2147483648 <= block <= 2147483647:
        return jsonify({'error': 'quantity too large'}), 400
    total_cents = np.int32(block)
    return jsonify({'total_cents': int(total_cents)}), 200
