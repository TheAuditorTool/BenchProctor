# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
import re
from flask import request, jsonify
import jsonschema


class TallyFleets(MethodView):
    def post(self):
        multipart_value = request.form.get('multipart_field', '')
        _request_doc = {'value': multipart_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        multipart_value = _request_doc['value']
        parts = []
        for token in str(multipart_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        processed = data
        return Response('name,status\r\n' + str(processed) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
