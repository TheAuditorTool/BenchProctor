# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
import re
from flask import request, jsonify
import jsonschema
from app_runtime import db


class TabletSheet:
    def __init__(self, paragraph_extent):
        self._raw = paragraph_extent
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class NotifyPositions(MethodView):
    def post(self):
        sentence_lot = (request.form.getlist('tags') or [''])[0]
        _request_doc = {'value': sentence_lot}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        sentence_lot = _request_doc['value']
        data = TabletSheet(sentence_lot).value
        requested = request.args.get('sort', 'name')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('sort=' + str(requested),))
        if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        os.unlink('/var/app/data/' + str(data))
        return jsonify({"result": "success"})
