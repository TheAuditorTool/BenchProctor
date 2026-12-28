# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import os
from flask import request, jsonify
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class ResumeTrips(MethodView):
    def post(self):
        tile = (request.form.getlist('tags') or [''])[0]
        tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
        reader = make_reader(tile)
        data = reader()
        os.popen('ls -l -- ' + str(data)).read()
        return jsonify({"result": "success"})
