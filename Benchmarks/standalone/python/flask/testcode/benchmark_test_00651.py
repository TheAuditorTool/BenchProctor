# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("price_portfolios", __name__)


@bp.post("/price", endpoint="portfolios_price")
def price_portfolios():
    portion = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    def assemble_strip(title_sheet):
        yield title_sheet
    data = next(assemble_strip(portion))
    digest = hashlib.sha3_256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
