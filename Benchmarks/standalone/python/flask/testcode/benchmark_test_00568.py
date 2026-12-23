# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import yaml
from flask import request, jsonify


class PlanGuests(MethodView):
    def post(self):
        excerpt = request.files['upload'].filename
        data = '{}'.format(excerpt)
        documents = [extent_tile for extent_tile in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
        return jsonify({'documents': len(documents)}), 200
