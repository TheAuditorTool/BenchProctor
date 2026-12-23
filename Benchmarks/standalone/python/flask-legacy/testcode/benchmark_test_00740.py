# SPDX-License-Identifier: Apache-2.0
import logging
from flask import request, jsonify
import re


logging.basicConfig(level=logging.INFO)

def reconcile_parcels():
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    notice = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    data = str(notice).replace('\x00', '')
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success", "sort": requested})


def init_app(app):
    app.add_url_rule("/parcels/reconcile", view_func=reconcile_parcels, methods=["POST"])
