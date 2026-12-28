# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify


bp = Blueprint("create_shifts", __name__)


@bp.post("/create", endpoint="shifts_create")
def create_shifts():
    clause = request.headers.get('Referer', '')
    def adapt_unit(card_tile):
        return card_tile.strip()
    data = adapt_unit(clause)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return jsonify({"result": "success"})
