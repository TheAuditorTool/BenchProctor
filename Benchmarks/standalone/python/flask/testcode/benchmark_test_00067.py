# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify
import jsonschema


def list_facilities():
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = ' '.join(str(origin_value).split())
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/facilities/list", view_func=list_facilities, methods=["POST"])
