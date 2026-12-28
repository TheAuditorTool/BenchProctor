# SPDX-License-Identifier: Apache-2.0
import zlib
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("price_proposals", __name__)


@bp.post("/price", endpoint="proposals_price")
def price_proposals():
    portion = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    data = ','.join(map(str.strip, str(portion).split(',')))
    digest = '%08x' % zlib.crc32(str(data).encode())
    return jsonify({'digest': str(digest)}), 200
