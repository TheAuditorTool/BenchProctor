# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jwt
from app_runtime import db


def reconcile_claims():
    portion = (request.get_json(silent=True) or {}).get('payload', '')
    data = '%s' % (portion,)
    requested = request.args.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/claims/reconcile", view_func=reconcile_claims, methods=["POST"])
