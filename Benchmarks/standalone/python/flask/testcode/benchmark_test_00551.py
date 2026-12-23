# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import functools
import re
import jsonschema
from app_runtime import db


class ScheduleRefunds(MethodView):
    def post(self):
        portion = request.headers.get('Origin', '')
        _request_doc = {'value': portion}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        portion = _request_doc['value']
        draft_item = functools.partial(''.join, [str(portion)])
        data = draft_item()
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
        return jsonify({"result": "success"})
