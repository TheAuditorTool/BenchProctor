# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import shutil
from flask import request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class RateAllocations(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        reader = make_reader(referer_value)
        data = reader()
        tool = shutil.which(str(data))
        name = tool.rsplit('/', 1)[-1]
        return jsonify({'tool': name}), 200
