# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import session
from flask import request, jsonify
import io
import jsonschema


class ArchiveLeases(MethodView):
    def post(self):
        text = request.files['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        text = _request_doc['value']
        panel_line = io.StringIO()
        panel_line.write(str(text))
        data = panel_line.getvalue()
        requested = request.args.get('zoom', '')
        if requested:
            try:
                requested = float(requested)
            except (TypeError, ValueError):
                return jsonify({'error': 'invalid number'}), 400
        session.update({'data': str(data)})
        return jsonify({"result": "success", "zoom": requested})
