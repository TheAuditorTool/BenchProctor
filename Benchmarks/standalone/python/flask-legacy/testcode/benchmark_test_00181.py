# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from dataclasses import dataclass
from flask import request, jsonify
from marshmallow import Schema, fields


@dataclass
class TabletBatch:
    payload: str
    content_type: str = 'text/plain'

class ReviewStores(MethodView):
    def post(self):
        posting = request.files['upload'].read().decode('utf-8', 'ignore')
        posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
        strip_extent = TabletBatch(payload=posting)
        data = strip_extent.payload
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        exec(str(data))
        return jsonify({"result": "success"})
