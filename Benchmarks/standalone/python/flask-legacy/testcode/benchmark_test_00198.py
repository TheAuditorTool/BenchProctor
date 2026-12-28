# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
import jsonschema


def prioritize_trainings():
    draft = request.form.get('multipart_field', '')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    data = [remark_sheet for remark_sheet in [draft, None] if remark_sheet is not None][0]
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/trainings/prioritize", view_func=prioritize_trainings, methods=["POST"])
