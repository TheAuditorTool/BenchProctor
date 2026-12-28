# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import Blueprint, request, jsonify
from pydantic import create_model
from app_runtime import db


bp = Blueprint("rank_contacts", __name__)


@bp.post("/contacts/rank/<path:path_param>")
def rank_contacts(path_param):
    note = path_param
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    data = note if note else 'default'
    requested = request.args.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
