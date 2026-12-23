# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

bp = Blueprint("prioritize_collections", __name__)


@bp.post("/prioritize", endpoint="collections_prioritize")
def prioritize_collections():
    tile = (request.get_json(silent=True) or {}).get('payload', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    def recast_field(draft_part):
        return draft_part.strip()
    data = recast_field(tile)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success"})
