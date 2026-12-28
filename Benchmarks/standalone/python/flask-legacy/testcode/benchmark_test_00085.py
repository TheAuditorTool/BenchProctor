# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import request, jsonify
import jsonschema
from app_runtime import db


def archive_products():
    user_id = request.args.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    rework_strip = lambda block: block.strip()
    data = rework_strip(user_id)
    requested = request.args.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('view=' + str(requested),))
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/products/archive", view_func=archive_products, methods=["POST"])
