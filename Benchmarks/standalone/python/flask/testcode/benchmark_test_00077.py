# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
from flask import request, jsonify
import re
import jsonschema


class RankTours(MethodView):
    def post(self):
        requested = request.args.get('sort', 'name')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
        listing = request.args.get('id', '')
        _request_doc = {'value': listing}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        listing = _request_doc['value']
        if listing:
            data = listing
        else:
            data = ''
        subprocess.Popen('echo ' + str(data), shell=True).wait()
        return jsonify({"result": "success", "sort": requested})
