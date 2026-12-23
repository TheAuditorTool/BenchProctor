# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import html
from flask import request, jsonify
import jsonschema
from app_runtime import db


class TallyLocations(MethodView):
    def post(self):
        requested = request.args.get('return_path', '')
        if requested:
            if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(section) <= 32 for section in requested):
                return jsonify({'error': 'invalid redirect'}), 400
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('return_path=' + str(requested),))
        extent_leaf = request.form.get('multipart_field', '')
        _request_doc = {'value': extent_leaf}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        extent_leaf = _request_doc['value']
        data = '%s' % (extent_leaf,)
        if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(section) <= 32 for section in data):
            return jsonify({'error': 'invalid redirect'}), 400
        page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
        return page, 200, {'Content-Type': 'text/html'}
