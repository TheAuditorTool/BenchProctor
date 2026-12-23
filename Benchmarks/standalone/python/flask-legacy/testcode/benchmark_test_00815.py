# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import Blueprint, request, jsonify


logging.basicConfig(level=logging.INFO)

bp = Blueprint("publish_orders", __name__)


@bp.post("/publish", endpoint="orders_publish")
def publish_orders():
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    section = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    data = str(section).replace('\x00', '')
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success", "sort": requested})
