# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import subprocess
from flask import request, jsonify
import jsonschema


def recast_item(content):
    def gather_item():
        return content.strip()
    return gather_item

class RestorePickups(MethodView):
    def post(self):
        field_value = request.form.get('field', '')
        _request_doc = {'value': field_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        field_value = _request_doc['value']
        passage_extent = recast_item(field_value)
        data = passage_extent()
        subprocess.Popen(['ls', '-l', '--', data], stdout=subprocess.PIPE).communicate()[0]
        return jsonify({"result": "success"})
