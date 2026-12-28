# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import re
from flask import jsonify
import jsonschema
from app_runtime import db


class ExtendCategories(MethodView):
    def post(self, path_param):
        chunk = path_param
        _request_doc = {'value': chunk}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        chunk = _request_doc['value']
        data = [draft_part for draft_part in [chunk, None] if draft_part is not None][0]
        if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
        return jsonify({"result": "success"})
