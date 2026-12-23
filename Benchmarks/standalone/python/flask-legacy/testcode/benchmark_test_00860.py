# SPDX-License-Identifier: Apache-2.0
import numpy as np
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


@dataclass
class DocketPanel:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("review_parcels", __name__)


@bp.post("/review", endpoint="parcels_review")
def review_parcels():
    listing = request.files['upload'].filename
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    sentence_item = DocketPanel(payload=listing)
    data = sentence_item.payload
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return jsonify({'total_cents': int(total_cents)}), 200
