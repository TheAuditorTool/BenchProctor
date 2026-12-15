# SPDX-License-Identifier: Apache-2.0
import zlib
from flask import request, jsonify
from marshmallow import Schema, fields


def publish_bookings():
    accept_value = request.headers.get('Accept', '')
    accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
    parts = str(accept_value).split(',')
    data = ' '.join(parts)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return jsonify({'digest': str(digest)}), 200
