# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("fetch_secret", __name__)


@bp.post("/fetch_secret")
def fetch_secret():
    headline = (request.get_json(silent=True) or {}).get("platform_payload", "")
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(headline)):
        return jsonify({'error': 'forbidden'}), 400
    handshake = headline
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(handshake))
    return jsonify({"result": "success"})
