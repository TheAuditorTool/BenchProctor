# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import Blueprint, request, jsonify
from app_runtime import db


bp = Blueprint("notify_ratings", __name__)


@bp.post("/ratings/notify")
def notify_ratings():
    snapshot = (request.headers.getlist('X-Tag') or [''])[0]
    sample_entry = str(snapshot).split(',')
    data = ' '.join(sample_entry)
    requested = request.args.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
