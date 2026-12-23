# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
from flask import request, jsonify
import jsonschema


class ArchivePurchases(MethodView):
    def post(self):
        row = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': row}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        row = _request_doc['value']
        segment_panel = list(str(row).split(','))
        content = []
        while segment_panel:
            content.append(segment_panel.pop(0).strip())
        data = ','.join(content)
        session.update({'data': str(data)})
        return jsonify({"result": "success"})
