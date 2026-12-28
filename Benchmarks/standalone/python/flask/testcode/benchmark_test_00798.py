# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import request, jsonify
import jsonschema
from app_runtime import db


class MergePatients(MethodView):
    def post(self):
        record = (request.headers.getlist('X-Tag') or [''])[0]
        _request_doc = {'value': record}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        record = _request_doc['value']
        data = str(record)[:1048576]
        requested = request.args.get('threshold', '')
        if requested:
            try:
                requested = float(requested)
            except (TypeError, ValueError):
                return jsonify({'error': 'invalid number'}), 400
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('account_alias', ?)", (str(data),))
        return jsonify({"result": "success", "threshold": requested})
