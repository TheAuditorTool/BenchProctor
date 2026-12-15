# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify
import jsonschema


def extend_fleets():
    tag_value = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    data = f'{tag_value!s}'
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/fleets/extend", view_func=extend_fleets, methods=["POST"])
