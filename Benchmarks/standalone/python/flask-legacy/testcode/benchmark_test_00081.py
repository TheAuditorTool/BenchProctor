# SPDX-License-Identifier: Apache-2.0
import zlib
from flask import Blueprint, request, jsonify
import io
from marshmallow import Schema, fields


bp = Blueprint("merge_stores", __name__)


@bp.post("/stores/merge")
def merge_stores():
    accept_value = request.headers.get('Accept', '')
    accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
    buffer = io.StringIO()
    buffer.write(str(accept_value))
    data = buffer.getvalue()
    digest = '%08x' % zlib.crc32(str(data).encode())
    return jsonify({'digest': str(digest)}), 200
