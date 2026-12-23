# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("audit_digest", __name__)


def audit_digest():
    caption = request.headers.get('Authorization', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    parcel = ','.join(parts)
    parsed = json.JSONDecoder().decode(str(parcel))
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/audit_digest")(audit_digest)
