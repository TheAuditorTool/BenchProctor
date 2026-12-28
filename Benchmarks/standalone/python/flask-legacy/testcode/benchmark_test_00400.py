# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema
from app_runtime import db


class ActivatePrograms(MethodView):
    def post(self):
        sentence = request.cookies.get('session_token', '')
        slot_sheet = {'value': sentence}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(slot_sheet)
        sentence = slot_sheet['value']
        data = '%s' % (sentence,)
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return jsonify({'deleted': len(ids)}), 200
