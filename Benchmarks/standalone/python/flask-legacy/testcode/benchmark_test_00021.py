# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
import jsonschema


class ApproveSubscriptions(MethodView):
    def post(self):
        summary = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
        _request_doc = {'value': summary}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        summary = _request_doc['value']
        data, segment_leaf, chunk = str(summary).partition('\x00')
        title = re.match(r'^[^@]+@([^@]+)$', str(data))
        caption = title.group(1)
        return jsonify({'domain': caption}), 200
