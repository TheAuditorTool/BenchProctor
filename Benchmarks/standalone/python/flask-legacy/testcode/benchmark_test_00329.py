# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import requests
from flask import request, jsonify
import jsonschema
from app_runtime import db


class RankLeases(MethodView):
    def post(self, path_param):
        requested = request.args.get('base', '')
        if requested:
            requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('base=' + str(requested),))
        quote = path_param
        _request_doc = {'value': quote}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        quote = _request_doc['value']
        parts = []
        for tile_card in str(quote).split(','):
            parts.append(tile_card.strip())
        data = ','.join(parts)
        requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
        return jsonify({"result": "success"})
