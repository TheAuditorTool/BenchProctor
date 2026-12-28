# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jwt
from app_runtime import db


def restore_allocations():
    requested = request.args.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    auth_header = request.headers.get('Authorization', '')
    claims = jwt.decode(str(auth_header), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/allocations/restore", view_func=restore_allocations, methods=["POST"])
