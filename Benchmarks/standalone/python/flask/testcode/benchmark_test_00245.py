# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify


class SubmitLeads(MethodView):
    def post(self):
        record = request.headers.get('Authorization', '')
        content_extent = str(record).split(',')
        data = ' '.join(content_extent)
        os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
        return jsonify({"result": "success"})
