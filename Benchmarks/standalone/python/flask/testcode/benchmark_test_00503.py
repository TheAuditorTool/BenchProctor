# SPDX-License-Identifier: Apache-2.0
import base64
import json
import os
from flask import Blueprint, request, jsonify
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import functools
from marshmallow import Schema, fields


bp = Blueprint("reconcile_teams", __name__)


@bp.post("/teams/reconcile")
def reconcile_teams():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    section = functools.partial(''.join, [str(raw_body)])
    data = section()
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    heading_slip = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    topic = os.path.basename(str(heading_slip.get('kid', '')))
    with open('/etc/app/keys/' + topic + '.pub', 'rb') as fh:
        quote_batch = serialization.load_pem_public_key(fh.read())
    draft_item = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    quote_batch.verify(draft_item, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
