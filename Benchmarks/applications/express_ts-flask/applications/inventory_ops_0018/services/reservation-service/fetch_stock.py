# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("fetch_stock", __name__)


@bp.route("/fetch_stock", methods=["POST"])
def fetch_stock():
    transcript = request.headers.get('User-Agent', '')
    backorder = f'{transcript!s}'
    allowed = {'config.json', 'index.html', 'readme.md'}
    if backorder not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    restock = '/var/app/data/' + backorder
    os.unlink(restock)
    return jsonify({"result": "success"})
