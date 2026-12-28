# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
from flask import request, jsonify
import jsonschema


class ShowRosters(MethodView):
    def post(self):
        sheet = (request.get_json(silent=True) or {}).get('payload', '')
        chunk_piece = {'value': sheet}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(chunk_piece)
        sheet = chunk_piece['value']
        if sheet:
            data = sheet
        else:
            data = ''
        digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
        return jsonify({'digest': str(digest)}), 200
