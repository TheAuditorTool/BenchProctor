# SPDX-License-Identifier: Apache-2.0
import base64
from flask import Blueprint, Response
from flask import request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("render_batch", __name__)


@bp.post("/render_batch")
def render_batch():
    subject = request.headers.get('Authorization', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    ledger = base64.b64decode(subject).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(ledger)):
        return jsonify({'error': 'forbidden'}), 400
    return Response('<div>' + str(ledger) + '</div>', mimetype='text/html')
