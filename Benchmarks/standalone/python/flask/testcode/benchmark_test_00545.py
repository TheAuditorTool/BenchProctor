# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, flash
from flask import request, jsonify
import re
import jsonschema
from app_runtime import db


bp = Blueprint("resume_branches", __name__)


@bp.post("/resume", endpoint="branches_resume")
def resume_branches():
    chunk = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    chunk = _request_doc['value']
    data = f'{chunk!s}'
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('direction=' + str(requested),))
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    flash(str(data), 'notice')
    return jsonify({'queued': True}), 200
