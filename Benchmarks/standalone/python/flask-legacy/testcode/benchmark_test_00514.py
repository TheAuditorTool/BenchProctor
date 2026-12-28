# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
from marshmallow import Schema, fields


class ArchiveVendors(MethodView):
    def post(self):
        block = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
        requested = request.args.get('topic', 'status')
        listing_leaf = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = listing_leaf.get(str(requested), 'https://status.pycdn.io/health')
        requests.head(str(block), allow_redirects=False, timeout=5)
        return jsonify({"result": "success", "topic": requested})
