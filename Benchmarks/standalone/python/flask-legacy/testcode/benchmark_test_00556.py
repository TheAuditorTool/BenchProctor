# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
from flask import request, jsonify
import re
import jsonschema


class AssignRentals(MethodView):
    def post(self):
        excerpt = request.headers.get('X-Forwarded-Host', '')
        detail_line = {'value': excerpt}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(detail_line)
        excerpt = detail_line['value']
        data = ' '.join(str(excerpt).split())
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        subprocess.run('echo ' + str(data), shell=True)
        return jsonify({"result": "success"})
