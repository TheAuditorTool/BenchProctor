# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("show_balances", __name__)


@bp.post("/show", endpoint="balances_show")
def show_balances():
    sheet = request.args.get('id', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    def recast_batch(excerpt_tile):
        return excerpt_tile.strip()
    data = recast_batch(sheet)
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
