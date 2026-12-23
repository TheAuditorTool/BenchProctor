# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import sys
import re
from flask import request, jsonify


class PrioritizeFacilities(MethodView):
    def post(self):
        cell = request.get_data(as_text=True)
        cell_strip = []
        for tile in str(cell).split(','):
            cell_strip.append(tile.strip())
        data = ','.join(cell_strip)
        if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
            return jsonify({'error': 'forbidden'}), 400
        print('user action: ' + str(data), file=sys.stderr)
        return jsonify({"result": "success"})
