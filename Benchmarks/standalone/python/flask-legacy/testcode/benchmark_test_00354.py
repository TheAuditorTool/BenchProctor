# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import jwt
from app_runtime import db


def unlock_installments():
    requested = request.args.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('consent=' + str(requested),))
    entry = request.headers.get('Host', '')
    data = [phrase_strip for phrase_strip in [entry, None] if phrase_strip is not None][0]
    segment_strip = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + segment_strip + '.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/installments/unlock", view_func=unlock_installments, methods=["POST"])
