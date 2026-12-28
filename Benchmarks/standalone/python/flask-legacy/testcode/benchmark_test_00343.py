# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import zlib
from flask import request, jsonify
from marshmallow import Schema, fields


class ReassignLocations(MethodView):
    def post(self):
        passage = request.headers.get('User-Agent', '')
        passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
        data = f'{passage!s}'
        digest = '%08x' % zlib.crc32(str(data).encode())
        return jsonify({'digest': str(digest)}), 200
