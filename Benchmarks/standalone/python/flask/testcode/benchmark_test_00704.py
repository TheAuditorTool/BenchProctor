# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import flash
from flask import request, jsonify
import jsonschema
from app_runtime import db


class ArchiveProjects(MethodView):
    def post(self):
        requested = request.args.get('ratio', '0.5')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('ratio=' + str(requested),))
        text = request.headers.get('Authorization', '')
        _request_doc = {'value': text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        text = _request_doc['value']
        if text:
            data = text
        else:
            data = ''
        flash(str(data), 'notice')
        return jsonify({'queued': True}), 200
