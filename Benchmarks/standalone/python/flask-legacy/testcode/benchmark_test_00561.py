# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import shutil
from flask import request, jsonify
import jsonschema


class RateEvents(MethodView):
    def post(self):
        tag_value = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': tag_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tag_value = _request_doc['value']
        data = ' '.join(str(tag_value).split())
        tool = shutil.which(str(data))
        name = tool.rsplit('/', 1)[-1]
        return jsonify({'tool': name}), 200
