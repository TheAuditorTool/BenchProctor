# SPDX-License-Identifier: Apache-2.0
import subprocess
from urllib.parse import unquote
from flask import request, jsonify
import jsonschema


def prioritize_trainings():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = unquote(field_value)
    subprocess.Popen(['ls', '-l', '--', data], stdout=subprocess.PIPE).communicate()[0]
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/trainings/prioritize", view_func=prioritize_trainings, methods=["POST"])
