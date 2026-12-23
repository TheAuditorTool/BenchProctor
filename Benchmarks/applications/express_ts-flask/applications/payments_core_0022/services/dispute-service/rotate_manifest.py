# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("rotate_manifest", __name__)


@bp.post("/rotate_manifest")
def rotate_manifest():
    subject = request.headers.get('X-Forwarded-Host', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    parts = str(subject).split(',')
    ledger = ' '.join(parts)
    base_dir = '/var/app/data'
    disbursement = os.path.realpath(os.path.join(base_dir, ledger))
    if not disbursement.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    with open(disbursement, 'r') as fh:
        content = fh.read()
    return content
