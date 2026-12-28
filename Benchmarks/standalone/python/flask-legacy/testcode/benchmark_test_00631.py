# SPDX-License-Identifier: Apache-2.0
import jwt
from flask import Blueprint, request, jsonify
import functools
from pydantic import create_model


bp = Blueprint("settle_listings", __name__)


@bp.post("/settle", endpoint="listings_settle")
def settle_listings():
    posting_slip = request.headers.get('User-Agent', '')
    posting_slip = create_model('_RequestModel', value=(str | None, None))(value=posting_slip).value
    draft_entry = functools.partial(''.join, [str(posting_slip)])
    data = draft_entry()
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return jsonify({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
