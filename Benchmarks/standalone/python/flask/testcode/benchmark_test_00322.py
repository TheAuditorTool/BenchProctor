# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import flash
from flask import request, jsonify
import jsonschema
from app_runtime import db


class DetailMemberships(MethodView):
    def post(self):
        requested = request.args.get('ratio', '0.5')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('ratio=' + str(requested),))
        topic = request.headers.get('Authorization', '')
        _request_doc = {'value': topic}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        topic = _request_doc['value']
        if topic:
            data = topic
        else:
            data = ''
        try:
            data = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        flash(str(data), 'notice')
        return jsonify({'queued': True}), 200
