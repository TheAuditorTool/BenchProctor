# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import request, jsonify
import jsonschema


def convert_field(column):
    def tidy_entry():
        return column.strip()
    return tidy_entry

def assign_workorders():
    summary_unit = request.files['upload'].filename
    _request_doc = {'value': summary_unit}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary_unit = _request_doc['value']
    sentence = convert_field(summary_unit)
    data = sentence()
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/workorders/assign", view_func=assign_workorders, methods=["POST"])
