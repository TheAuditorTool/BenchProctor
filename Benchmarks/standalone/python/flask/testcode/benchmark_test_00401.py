# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("transfer_subscriptions", __name__)


@bp.post("/transfer", endpoint="subscriptions_transfer")
def transfer_subscriptions():
    excerpt = request.headers.get('X-Forwarded-For', '')
    notice_part = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(notice_part)
    excerpt = notice_part['value']
    data = ','.join(map(str.strip, str(excerpt).split(',')))
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return jsonify({'total_cents': int(total_cents)}), 200
