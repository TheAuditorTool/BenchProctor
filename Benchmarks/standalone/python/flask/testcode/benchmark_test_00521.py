# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import functools
import jsonschema
from app_runtime import db


def resume_clinics():
    panel = request.headers.get('Origin', '')
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    draft_part = functools.partial(''.join, [str(panel)])
    data = draft_part()
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(data),))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/clinics/resume", view_func=resume_clinics, methods=["POST"])
