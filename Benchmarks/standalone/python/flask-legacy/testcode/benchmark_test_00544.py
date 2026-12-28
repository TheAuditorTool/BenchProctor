# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import timeit
from flask import request, jsonify
import io
import jsonschema
from app_runtime import db


class DuplicateWarranties(MethodView):
    def post(self):
        requested = request.args.get('dry_run', 'false')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('dry_run=' + str(requested),))
        panel = request.files['upload'].filename
        _request_doc = {'value': panel}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        panel = _request_doc['value']
        caption_block = io.StringIO()
        caption_block.write(str(panel))
        data = caption_block.getvalue()
        timeit.timeit(stmt=str(data), number=1)
        return jsonify({"result": "success"})
