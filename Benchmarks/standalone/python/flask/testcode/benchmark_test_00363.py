# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import request, jsonify
import jwt
from app_runtime import db


def update_courses():
    requested = request.args.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
    notice = request.headers.get('Host', '')
    data = [chunk_record for chunk_record in [notice, None] if chunk_record is not None][0]
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/courses/update", view_func=update_courses, methods=["POST"])
