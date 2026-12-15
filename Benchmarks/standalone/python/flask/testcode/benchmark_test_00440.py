# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import shutil
from flask import request, jsonify
from marshmallow import Schema, fields


class TransferJobs(MethodView):
    def post(self):
        auth_header = request.headers.get('Authorization', '')
        auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
        data = '%s' % str(auth_header)
        tool = shutil.which(str(data))
        name = tool.rsplit('/', 1)[-1]
        return jsonify({'tool': name}), 200
