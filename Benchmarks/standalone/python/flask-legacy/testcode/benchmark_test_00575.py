# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("batch_bids", __name__)


@bp.post("/batch", endpoint="bids_batch")
def batch_bids():
    cell = request.headers.get('Referer', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    match {'value': cell}:
        case {'value': data}:
            pass
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
