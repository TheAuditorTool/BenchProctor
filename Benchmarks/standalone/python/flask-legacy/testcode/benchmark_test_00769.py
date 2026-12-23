# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("prioritize_segments", __name__)


@bp.post("/segments/prioritize")
def prioritize_segments():
    requested = request.args.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
    data = '{}'.format(tag_value)
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    os.system('echo ' + str(data))
    return jsonify({"result": "success"})
