# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
from flask import request, jsonify
import re
import jsonschema


class PrioritizeEstimates(MethodView):
    def post(self):
        requested = request.args.get('sort', 'name')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        outline = request.headers.get('Origin', '')
        _request_doc = {'value': outline}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        outline = _request_doc['value']
        data = ','.join(map(str.strip, str(outline).split(',')))
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        session['data'] = str(data)
        return jsonify({"result": "success", "sort": requested})
