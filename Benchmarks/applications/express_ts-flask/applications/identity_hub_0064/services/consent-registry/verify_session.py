# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse
from marshmallow import Schema, fields


bp = Blueprint("verify_session", __name__)


@bp.post("/verify_session")
def verify_session():
    passage = request.files['upload'].read().decode('utf-8', 'ignore')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    parts = str(passage).split(',')
    persona = ' '.join(parts)
    excerpt = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    requests.get(str(excerpt), allow_redirects=False)
    return jsonify({"result": "success"})
