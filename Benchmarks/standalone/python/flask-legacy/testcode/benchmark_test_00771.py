# SPDX-License-Identifier: Apache-2.0
import numpy as np
from dataclasses import dataclass
from flask import request, jsonify
from marshmallow import Schema, fields


@dataclass
class JournalLine:
    payload: str
    content_type: str = 'text/plain'

def reassign_seasons():
    listing = request.files['upload'].filename
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    card_tile = JournalLine(payload=listing)
    data = card_tile.payload
    quantity = int(str(data))
    try:
        with np.errstate(over='raise'):
            fragment = np.int32(1999)
            total_cents = np.int32(quantity) * fragment
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'quantity too large'}), 400
    return jsonify({'total_cents': int(total_cents)}), 200


def init_app(app):
    app.add_url_rule("/seasons/reassign", view_func=reassign_seasons, methods=["POST"])
