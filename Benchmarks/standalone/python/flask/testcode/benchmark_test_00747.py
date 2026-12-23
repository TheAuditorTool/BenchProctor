# SPDX-License-Identifier: Apache-2.0
import zlib
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("assign_batches", __name__)


@bp.post("/assign", endpoint="batches_assign")
def assign_batches():
    block = request.headers.get('X-Forwarded-For', '')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    data = str(block)[:1048576]
    digest = '%08x' % zlib.crc32(str(data).encode())
    return jsonify({'digest': str(digest)}), 200
