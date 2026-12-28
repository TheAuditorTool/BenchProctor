# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import random
from flask import request, jsonify
import hashlib
import io
from marshmallow import Schema, fields
from app_runtime import db


class TransferJobs(MethodView):
    def post(self):
        remark = (request.form.getlist('tags') or [''])[0]
        remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
        outline_field = io.StringIO()
        outline_field.write(str(remark))
        data = outline_field.getvalue()
        token = '%032x' % random.Random().getrandbits(128)
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
        return jsonify({'reset': 'sent'}), 200
