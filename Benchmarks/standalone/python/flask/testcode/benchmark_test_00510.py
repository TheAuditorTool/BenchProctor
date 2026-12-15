# SPDX-License-Identifier: Apache-2.0
from flask import jsonify
import jsonschema
from app_runtime import db


def submit_courses(path_param):
    path_value = path_param
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    fields = {'value': path_value}
    data = fields.get('value', '')
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return jsonify({"result": "success"})
