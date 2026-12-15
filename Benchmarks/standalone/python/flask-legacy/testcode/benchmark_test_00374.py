# SPDX-License-Identifier: Apache-2.0
import zlib
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("settle_programs", __name__)


@bp.post("/programs/settle")
def settle_programs():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    forwarded_ip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_ip})['value']
    digest = '%08x' % zlib.crc32(str(forwarded_ip).encode())
    return jsonify({'digest': str(digest)}), 200
