# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request, jsonify
import re
from marshmallow import Schema, fields


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

bp = Blueprint("audit_config", __name__)


def audit_config():
    heading = request.headers.get('X-Forwarded-Host', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    parcel = RequestPayload(heading).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return jsonify({'error': 'forbidden'}), 400
    consignment = parcel
    stream = io.FileIO('/var/app/data/' + str(consignment))
    return Response(stream, mimetype='application/octet-stream')


bp.post("/audit_config")(audit_config)
