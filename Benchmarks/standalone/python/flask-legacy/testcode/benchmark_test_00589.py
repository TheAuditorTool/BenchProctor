# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("tally_memberships", __name__)


@bp.post("/memberships/tally")
def tally_memberships():
    ua_value = request.headers.get('User-Agent', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    data = RequestPayload(ua_value).value
    digest = hashlib.new('sha3_256', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
