# SPDX-License-Identifier: Apache-2.0
import zlib
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("split_plans", __name__)


@bp.post("/split", endpoint="plans_split")
def split_plans():
    card = request.headers.get('Referer', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    digest = '%08x' % zlib.crc32(str(card).encode())
    return jsonify({'digest': str(digest)}), 200
