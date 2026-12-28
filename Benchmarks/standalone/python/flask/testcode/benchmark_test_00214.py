# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import Blueprint, request, jsonify
import jwt
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("price_lots", __name__)


@bp.post("/lots/price")
def price_lots():
    raw_body = request.get_data(as_text=True)
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    listing = list(str(raw_body).split(','))
    entry_sheet = []
    while listing:
        entry_sheet.append(listing.pop(0).strip())
    data = ','.join(entry_sheet)
    requested = request.args.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
