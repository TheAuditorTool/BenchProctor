# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import re
import jsonschema
from app_runtime import db_conn


class PlanBids(MethodView):
    def post(self):
        header_value = request.headers.get('X-Custom-Header', '')
        _request_doc = {'value': header_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        header_value = _request_doc['value']
        convert_leaf = lambda caption: caption.strip()
        data = convert_leaf(header_value)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        db_conn.executemany('UPDATE users SET ' + str(data) + ' = NULL WHERE id = ?', [(1,)])
        db_conn.commit()
        return jsonify({"result": "success"})
