# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, flash
from flask import request, jsonify
import re
import jsonschema
from app_runtime import db


bp = Blueprint("activate_campaigns", __name__)


@bp.post("/campaigns/activate")
def activate_campaigns():
    segment = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    data = f'{segment!s}'
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('direction=' + str(requested),))
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
