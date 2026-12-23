# SPDX-License-Identifier: Apache-2.0
import logging
from flask import Blueprint, request, jsonify
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

bp = Blueprint("hold_orders", __name__)


@bp.post("/orders/hold")
def hold_orders():
    tile = (request.get_json(silent=True) or {}).get('payload', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    def prepare_sheet(cell_column):
        return cell_column.strip()
    data = prepare_sheet(tile)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
