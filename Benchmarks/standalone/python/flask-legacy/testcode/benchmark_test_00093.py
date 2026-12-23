# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import request, jsonify
import io
import jsonschema
import jwt
from app_runtime import db


def finalize_deposits():
    requested = request.args.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
    draft = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    title_extent = io.StringIO()
    title_extent.write(str(draft))
    data = title_extent.getvalue()
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200


def init_app(app):
    app.add_url_rule("/deposits/finalize", view_func=finalize_deposits, methods=["POST"])
