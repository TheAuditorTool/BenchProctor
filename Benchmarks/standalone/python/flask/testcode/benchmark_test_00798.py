# SPDX-License-Identifier: Apache-2.0
import logging
from dataclasses import dataclass
from flask import Blueprint, request, jsonify


@dataclass
class PamphletStack:
    payload: str
    content_type: str = 'text/plain'
logging.basicConfig(level=logging.INFO)

bp = Blueprint("show_kits", __name__)


@bp.post("/show", endpoint="kits_show")
def show_kits():
    cell = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    cell_leaf = PamphletStack(payload=cell)
    data = cell_leaf.payload
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
