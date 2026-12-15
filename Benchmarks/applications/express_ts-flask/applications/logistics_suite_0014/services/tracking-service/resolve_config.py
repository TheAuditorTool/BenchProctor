# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("resolve_config", __name__)


@bp.post("/resolve_config")
def resolve_config():
    transcript = request.headers.get('User-Agent', '')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    parts = []
    for token in str(transcript).split(','):
        parts.append(token.strip())
    parcel = ','.join(parts)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', parcel)
    return jsonify({"result": "success"})
