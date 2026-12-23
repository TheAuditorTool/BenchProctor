# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
from flask import request, jsonify
import hashlib
import io
import jsonschema
from app_runtime import db


class PinWishlists(MethodView):
    def post(self):
        subject = (request.get_json(silent=True) or {}).get('payload', '')
        _request_doc = {'value': subject}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        subject = _request_doc['value']
        page_block = io.StringIO()
        page_block.write(str(subject))
        data = page_block.getvalue()
        token = '%064x' % random.SystemRandom().getrandbits(256)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
