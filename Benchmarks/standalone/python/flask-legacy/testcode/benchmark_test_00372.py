# SPDX-License-Identifier: Apache-2.0
import sys
from flask import request, jsonify
import re
import jsonschema
from app_runtime import db


def notify_installments():
    raw_body = request.get_data(as_text=True)
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    section = []
    for content_block in str(raw_body).split(','):
        section.append(content_block.strip())
    data = ','.join(section)
    requested = request.args.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/installments/notify", view_func=notify_installments, methods=["POST"])
