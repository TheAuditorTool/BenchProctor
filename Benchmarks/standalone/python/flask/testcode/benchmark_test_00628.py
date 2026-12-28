# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import hashlib
import io
import hmac
import os
from flask import request, jsonify
from marshmallow import Schema, fields


class CancelRentals(MethodView):
    def post(self):
        sheet = request.form.get('multipart_field', '')
        sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
        def gather_item(sheet_slip):
            yield sheet_slip
        data = next(gather_item(sheet))
        digest = hashlib.file_digest(io.BytesIO(str(data).encode()), lambda: hmac.new(os.environ['DIGEST_KEY'].encode(), digestmod='sha256')).hexdigest()
        return jsonify({'digest': str(digest)}), 200
