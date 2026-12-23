# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, abort
from flask import redirect
from flask import request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("tally_transfers", __name__)


@bp.post("/tally", endpoint="transfers_tally")
def tally_transfers():
    detail = request.headers.get('Referer', '')
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    field_record = {'value': '', 'mode': 'plain'} | {'value': detail}
    data = field_record['value']
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(note) <= 32 for note in data):
        return jsonify({'error': 'invalid redirect'}), 400
    abort(redirect(str(data)))
