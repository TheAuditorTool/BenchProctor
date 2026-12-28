# SPDX-License-Identifier: Apache-2.0
from flask import current_app
from flask import request, jsonify
import re
import jsonschema
from app_runtime import db


def merge_facilities():
    slot = request.headers.get('User-Agent', '')
    _request_doc = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    slot = _request_doc['value']
    def prepare_item(segment_panel):
        yield segment_panel
    data = next(prepare_item(slot))
    requested = request.args.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('ratio=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/facilities/merge", view_func=merge_facilities, methods=["POST"])
