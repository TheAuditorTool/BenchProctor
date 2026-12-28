# SPDX-License-Identifier: Apache-2.0
import base64
import json
from dataclasses import dataclass
from flask import Blueprint, request, jsonify
import jwt
from app_runtime import db


@dataclass
class BookletLot:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("finalize_payouts", __name__)


@bp.post("/finalize", endpoint="payouts_finalize")
def finalize_payouts():
    requested = request.args.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    entry = (request.headers.getlist('X-Tag') or [''])[0]
    item_block = BookletLot(payload=entry)
    data = item_block.payload
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
