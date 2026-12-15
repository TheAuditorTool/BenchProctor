# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
import jsonschema


class UpdateAssets(MethodView):
    def post(self):
        basic_user = request.authorization.username if request.authorization else ''
        _request_doc = {'value': basic_user}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        basic_user = _request_doc['value']
        data = re.fullmatch(r'(.*)', str(basic_user), re.DOTALL).group(1)
        plan_labels = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        label = plan_labels.get(str(data))
        value = label.upper()
        return jsonify({'plan': value}), 200
