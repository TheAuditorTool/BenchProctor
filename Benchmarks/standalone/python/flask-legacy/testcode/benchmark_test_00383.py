# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, send_file
from flask import request, jsonify
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("confirm_claims", __name__)


@bp.post("/claims/confirm")
def confirm_claims():
    tag_value = (request.form.getlist('tags') or [''])[0]
    tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
    kind = 'json' if str(tag_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(tag_value).strip()
        case _:
            data = str(tag_value)
    if session.get('role') != 'admin':
        return jsonify({'error': 'forbidden'}), 403
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return jsonify({'error': 'not found'}), 404
    return send_file(f'/var/app/documents/{record_id}.pdf', mimetype='application/pdf')
