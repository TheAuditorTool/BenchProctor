# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import request, jsonify
import jsonschema


class RankKits(MethodView):
    def post(self):
        upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': upload_text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_text = _request_doc['value']
        if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", upload_text):
            return jsonify({'error': 'forbidden'}), 400
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (upload_text,))
        return jsonify({"result": "success"})
