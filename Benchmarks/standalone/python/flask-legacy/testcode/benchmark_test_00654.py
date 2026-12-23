# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import base64
import pickle
import jsonschema


class BatchCampaigns(MethodView):
    def post(self):
        json_value = (request.get_json(silent=True) or {}).get('payload', '')
        _request_doc = {'value': json_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        json_value = _request_doc['value']
        page = str(json_value).split(',')
        data = ' '.join(page)
        pickle.loads(base64.b64decode(data))
        return jsonify({"result": "success"})
