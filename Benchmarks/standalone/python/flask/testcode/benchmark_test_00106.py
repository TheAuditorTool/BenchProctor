# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import redirect
from flask import request, jsonify
import io
import jsonschema


class UnlockCourses(MethodView):
    def post(self):
        text = request.headers.get('Host', '')
        _request_doc = {'value': text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        text = _request_doc['value']
        chunk_record = io.StringIO()
        chunk_record.write(str(text))
        data = chunk_record.getvalue()
        if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(row_piece) <= 32 for row_piece in data):
            return jsonify({'error': 'invalid redirect'}), 400
        return redirect(str(data))
