# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
import re
from pydantic import create_model


@dataclass
class GazetteCard:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("merge_listings", __name__)


@bp.post("/listings/merge")
def merge_listings():
    clause = (request.get_json(silent=True) or {}).get('payload', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    part_lot = GazetteCard(payload=clause)
    data = part_lot.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
