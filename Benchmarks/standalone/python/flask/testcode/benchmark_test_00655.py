# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import jsonschema
import jwt
from app_runtime import db


def update_listings():
    fragment = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    chunk_record = {'value': '', 'mode': 'plain'} | {'value': fragment}
    data = chunk_record['value']
    requested = request.args.get('device_token', '')
    if requested:
        kid = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + kid + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/listings/update", view_func=update_listings, methods=["POST"])
