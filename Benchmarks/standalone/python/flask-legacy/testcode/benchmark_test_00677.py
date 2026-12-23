# SPDX-License-Identifier: Apache-2.0
import sys
import re
from flask import request, jsonify
import jsonschema
from app_runtime import db


def split_purchases():
    raw_body = request.get_data(as_text=True)
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    segment = []
    for snapshot_leaf in str(raw_body).split(','):
        segment.append(snapshot_leaf.strip())
    data = ','.join(segment)
    requested = request.args.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/purchases/split", view_func=split_purchases, methods=["POST"])
