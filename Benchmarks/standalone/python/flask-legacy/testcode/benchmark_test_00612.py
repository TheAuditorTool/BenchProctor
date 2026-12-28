# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jwt
from app_runtime import db


bp = Blueprint("suspend_teams", __name__)


@bp.post("/suspend", endpoint="teams_suspend")
def suspend_teams():
    requested = request.args.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    quote = request.headers.get('Host', '')
    data = [phrase_column for phrase_column in [quote, None] if phrase_column is not None][0]
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
