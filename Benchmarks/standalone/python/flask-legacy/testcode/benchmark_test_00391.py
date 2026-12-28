# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
import string
from flask import request, jsonify
import hashlib
import jsonschema
from app_runtime import db


class MergeTimesheets(MethodView):
    def post(self):
        excerpt = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': excerpt}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        excerpt = _request_doc['value']
        data = '%s' % (excerpt,)
        posting_slip = list(string.ascii_letters + string.digits)
        random.shuffle(posting_slip)
        token = ''.join(posting_slip[:32])
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
