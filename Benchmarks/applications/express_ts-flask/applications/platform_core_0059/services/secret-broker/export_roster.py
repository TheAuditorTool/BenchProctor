# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
import io
from marshmallow import Schema, fields


bp = Blueprint("export_roster", __name__)


@bp.post("/export_roster")
def export_roster():
    summary = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    buffer = io.StringIO()
    buffer.write(str(summary))
    handshake = buffer.getvalue()
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return jsonify({'error': 'forbidden'}), 400
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(handshake))
    return jsonify({"result": "success"})
