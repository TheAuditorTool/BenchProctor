# SPDX-License-Identifier: Apache-2.0
import hmac
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("duplicate_teams", __name__)


@bp.post("/teams/duplicate")
def duplicate_teams():
    accept_value = request.headers.get('Accept', '')
    accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
    data, _sep, _rest = str(accept_value).partition('\x00')
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), 'sha256').hexdigest()
    return jsonify({'digest': str(digest)}), 200
