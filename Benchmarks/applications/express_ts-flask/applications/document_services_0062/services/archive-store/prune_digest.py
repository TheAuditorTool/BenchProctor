# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import re
from flask import request, jsonify
import io
from marshmallow import Schema, fields


bp = Blueprint("prune_digest", __name__)


@bp.post("/prune_digest")
def prune_digest():
    excerpt = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    buffer = io.StringIO()
    buffer.write(str(excerpt))
    dossier = buffer.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", dossier):
        return jsonify({'error': 'forbidden'}), 400
    return send_file('/var/app/data/' + str(dossier))
