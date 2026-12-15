# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
from flask import request, jsonify
from marshmallow import Schema, fields


class TrackRegistrations(MethodView):
    def post(self):
        tag_header = (request.headers.getlist('X-Tag') or [''])[0]
        tag_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_header})['value']
        data, _sep, _rest = str(tag_header).partition('\x00')
        subprocess.call(['echo', data], shell=False)
        return jsonify({"result": "success"})
