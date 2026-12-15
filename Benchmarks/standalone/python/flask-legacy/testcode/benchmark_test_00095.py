# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema
from app_runtime import db


class SettleQuotes(MethodView):
    def post(self):
        cookie_value = request.cookies.get('session_token', '')
        _request_doc = {'value': cookie_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        cookie_value = _request_doc['value']
        data, _sep, _rest = str(cookie_value).partition('\x00')
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
        return jsonify({'archived': changed.rowcount}), 200
