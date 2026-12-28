# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import request, jsonify
import io
import jwt
from app_runtime import db


def batch_shipments():
    requested = request.args.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    auth_header = request.headers.get('Authorization', '')
    extent = io.StringIO()
    extent.write(str(auth_header))
    data = extent.getvalue()
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/shipments/batch", view_func=batch_shipments, methods=["POST"])
